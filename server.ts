import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dns from 'node:dns/promises';
import tls from 'node:tls';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';
import {
  analyzeUrlHeuristics,
  isPrivateOrReservedHost,
  validateExternalUrl,
} from './src/utils/urlAnalyzer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const app = express();
app.set('trust proxy', 1);

// Secure HTTP headers (relaxed CSP in dev for Vite inline script/HMR)
app.use(
  helmet({
    contentSecurityPolicy: IS_PROD
      ? {
          directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", 'https://apis.google.com'],
            styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
            fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
            imgSrc: ["'self'", 'data:', 'https://lh3.googleusercontent.com'],
            connectSrc: [
              "'self'",
              'https://*.googleapis.com',
              'https://*.firebaseio.com',
              'https://*.firebaseapp.com',
              'wss://*.firebaseio.com',
            ],
            frameSrc: ["'self'", 'https://*.firebaseapp.com', 'https://accounts.google.com'],
            objectSrc: ["'none'"],
            upgradeInsecureRequests: [],
          },
        }
      : false,
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
    frameguard: false, // Preview environment hosts the app inside an iframe
  })
);

app.use(express.json({ limit: '64kb' }));

// CORS restriction: allow same-origin and explicitly configured origins only
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
);
if (process.env.APP_URL) {
  try {
    allowedOrigins.add(new URL(process.env.APP_URL).origin);
  } catch {
    // ignore invalid APP_URL
  }
}

app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    const reqHost = req.headers['x-forwarded-host'] || req.headers.host;
    let sameOrigin = false;
    try {
      sameOrigin = new URL(origin).host === reqHost;
    } catch {
      sameOrigin = false;
    }
    if (sameOrigin || allowedOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    }
  }
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// Rate limiters
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a moment and try again.' },
});

const scanLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'URL scan rate limit reached. Please wait a minute before scanning again.' },
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Assistant rate limit reached. Please wait a moment and try again.' },
});

app.use('/api', apiLimiter);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getSafeBrowsingKey(): string | null {
  const key = process.env.GOOGLE_SAFE_BROWSING_API_KEY?.trim();
  if (!key) return null;
  return key;
}

// Health / capability readiness check (never leaks secret values)
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(getGeminiClient()),
    safeBrowsingConfigured: Boolean(getSafeBrowsingKey()),
  });
});

// Safe TLS certificate metadata inspection (no body fetched, no redirects followed)
async function inspectTlsCertificate(
  hostname: string,
  port: number
): Promise<{ checked: boolean; valid?: boolean; issuer?: string; validTo?: string; error?: string }> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: { checked: boolean; valid?: boolean; issuer?: string; validTo?: string; error?: string }) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    const socket = tls.connect(
      {
        host: hostname,
        port,
        servername: hostname,
        rejectUnauthorized: false,
      },
      () => {
        try {
          const cert = socket.getPeerCertificate();
          const authorized = socket.authorized;
          const rawIssuer = cert?.issuer?.O || cert?.issuer?.CN;
          const issuer = Array.isArray(rawIssuer) ? rawIssuer[0] : rawIssuer;
          const validTo = cert?.valid_to || undefined;
          socket.end();
          finish({ checked: true, valid: authorized, issuer, validTo });
        } catch {
          socket.destroy();
          finish({ checked: false, error: 'Unable to inspect certificate metadata.' });
        }
      }
    );

    socket.setTimeout(3000, () => {
      socket.destroy();
      finish({ checked: false, error: 'Certificate check timed out.' });
    });

    socket.on('error', () => {
      socket.destroy();
      finish({ checked: false, error: 'Could not establish TLS connection.' });
    });
  });
}

// Check Google Safe Browsing v4 API (server-side only)
async function checkGoogleSafeBrowsing(
  urlToCheck: string,
  apiKey: string
): Promise<{ checked: boolean; threats: string[]; error?: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const endpoint = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        client: { clientId: 'cyber-shield', clientVersion: '1.0.0' },
        threatInfo: {
          threatTypes: [
            'MALWARE',
            'SOCIAL_ENGINEERING',
            'UNWANTED_SOFTWARE',
            'POTENTIALLY_HARMFUL_APPLICATION',
          ],
          platformTypes: ['ANY_PLATFORM'],
          threatEntryTypes: ['URL'],
          threatEntries: [{ url: urlToCheck }],
        },
      }),
    });
    if (!response.ok) {
      return { checked: false, threats: [], error: `Safe Browsing service responded with status ${response.status}.` };
    }
    const data = (await response.json()) as {
      matches?: Array<{ threatType?: string }>;
    };
    const threats = (data.matches || [])
      .map((m) => m.threatType)
      .filter((t): t is string => Boolean(t));
    return { checked: true, threats };
  } catch {
    return { checked: false, threats: [], error: 'Threat intelligence lookup timed out or was unreachable.' };
  } finally {
    clearTimeout(timeout);
  }
}

const ScanUrlSchema = z.object({
  url: z.string().min(1).max(2048),
});

app.post('/api/scan-url', scanLimiter, async (req, res) => {
  const parsedBody = ScanUrlSchema.safeParse(req.body);
  if (!parsedBody.success) {
    res.status(400).json({ error: 'Please provide a valid URL string (max 2048 characters).' });
    return;
  }

  const validation = validateExternalUrl(parsedBody.data.url);
  if (!validation.ok || !validation.parsed) {
    res.status(400).json({
      error: validation.errorMessage || 'Invalid URL submitted.',
      errorCode: validation.errorCode,
    });
    return;
  }

  const parsedUrl = validation.parsed;
  const hostname = parsedUrl.hostname.toLowerCase();

  // DNS resolution SSRF defense (blocks hostnames resolving to private/loopback/metadata IPs)
  let dnsResolved = false;
  let dnsBlocked = false;
  try {
    const records = await dns.lookup(hostname, { all: true });
    if (records.length > 0) {
      dnsResolved = true;
      for (const rec of records) {
        if (isPrivateOrReservedHost(rec.address)) {
          dnsBlocked = true;
          break;
        }
      }
    }
  } catch {
    // Domain may not resolve (common for phishing/offline domains) — still run static heuristic check!
    dnsResolved = false;
  }

  if (dnsBlocked) {
    res.status(400).json({
      error: 'The domain resolves to a private or internal network address and cannot be scanned.',
      errorCode: 'PRIVATE_HOST',
    });
    return;
  }

  const heuristic = analyzeUrlHeuristics(parsedUrl);
  const reasons = [...heuristic.reasons];
  const indicators = [...heuristic.indicators];
  const recommendations = [...heuristic.recommendations];
  let riskScore = heuristic.riskScore;
  let riskLevel = heuristic.riskLevel;

  // Optional TLS metadata check (only for HTTPS, non-shortened, publicly resolvable hosts)
  let tlsInfo: { checked: boolean; valid?: boolean; issuer?: string; validTo?: string; error?: string } = {
    checked: false,
  };
  if (heuristic.httpsAvailable && !heuristic.isShortened && dnsResolved) {
    const targetPort = parsedUrl.port ? Number(parsedUrl.port) : 443;
    if (targetPort === 443) {
      tlsInfo = await inspectTlsCertificate(hostname, targetPort);
      if (tlsInfo.checked && tlsInfo.valid === false) {
        riskScore = Math.min(100, riskScore + 30);
        indicators.push('Invalid or untrusted TLS certificate');
        reasons.push('The HTTPS certificate presented by this host could not be verified as trusted.');
      }
    }
  }

  // Optional Google Safe Browsing v4 lookup (server-side API key)
  const sbKey = getSafeBrowsingKey();
  let threatIntelChecked = false;
  let threatIntelMatches: string[] = [];
  let threatIntelNote = 'Google Safe Browsing is not configured on this server. Result reflects heuristic pattern analysis only.';
  let analysisSource: 'threat_intel' | 'heuristic' | 'hybrid' = 'heuristic';

  if (sbKey) {
    const sbResult = await checkGoogleSafeBrowsing(parsedUrl.toString(), sbKey);
    threatIntelChecked = sbResult.checked;
    threatIntelMatches = sbResult.threats;
    if (sbResult.checked) {
      analysisSource = 'hybrid';
      if (sbResult.threats.length > 0) {
        riskScore = 100;
        riskLevel = 'DANGEROUS';
        indicators.unshift(`Threat intelligence match: ${sbResult.threats.join(', ')}`);
        reasons.unshift(
          `Google Safe Browsing flagged this URL for: ${sbResult.threats.join(', ')}. Do not visit this link.`
        );
        threatIntelNote = 'Verified with Google Safe Browsing v4 and combined with heuristic analysis.';
      } else {
        threatIntelNote =
          'No active matches reported by Google Safe Browsing v4 at scan time. Newly created scams may not yet appear in threat feeds.';
      }
    } else {
      threatIntelNote = sbResult.error || 'Threat intelligence lookup failed; showing heuristic analysis only.';
    }
  }

  if (riskScore >= 55) {
    riskLevel = 'DANGEROUS';
  } else if (riskScore >= 20) {
    riskLevel = 'SUSPICIOUS';
  } else {
    riskLevel = 'SAFE';
  }

  const summary =
    threatIntelMatches.length > 0
      ? `Flagged as dangerous by Google Safe Browsing (${threatIntelMatches.join(', ')}).`
      : riskLevel === 'DANGEROUS'
        ? `High-risk heuristic signals detected (${riskScore}/100). Avoid opening this link.`
        : riskLevel === 'SUSPICIOUS'
          ? `Caution advised: ${indicators.length} warning indicator${indicators.length === 1 ? '' : 's'} detected.`
          : threatIntelChecked
            ? 'No threats found by Google Safe Browsing or heuristic checks. Always stay cautious with unexpected links.'
            : 'No major suspicious URL patterns detected heuristically. Not verified against live threat feeds.';

  res.json({
    url: parsedUrl.toString(),
    hostname: heuristic.hostname,
    riskLevel,
    riskScore,
    analysisSource,
    summary,
    reasons: reasons.slice(0, 12),
    indicators: indicators.slice(0, 12),
    recommendations: recommendations.slice(0, 10),
    httpsAvailable: heuristic.httpsAvailable,
    isShortened: heuristic.isShortened,
    threatIntelChecked,
    threatIntelNote,
    threatIntelMatches,
    tlsInfo,
    dnsResolved,
    scannedAt: new Date().toISOString(),
  });
});

// Cyber Shield AI Assistant endpoint (strictly server-side Gemini)
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  text: z.string().min(1).max(3000),
});

const ChatRequestSchema = z.object({
  message: z.string().min(1).max(3000),
  language: z.enum(['en', 'te', 'hi']).default('en'),
  history: z.array(ChatMessageSchema).max(16).default([]),
});

const LANGUAGE_INSTRUCTIONS: Record<'en' | 'te' | 'hi', string> = {
  en: 'Respond in simple, clear, beginner-friendly English. Refer to the platform as Cyber Shield.',
  te: 'Respond clearly and naturally in Telugu (తెలుగు) using simple, beginner-friendly language. Refer to the platform as Cyber Kavach (సైబర్ కవచ్).',
  hi: 'Respond clearly and naturally in Hindi (हिन्दी) using simple, beginner-friendly language. Refer to the platform as Cyber Kavach (साइबर कवच).',
};

app.post('/api/chat', chatLimiter, async (req, res) => {
  const parsed = ChatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid message (1 to 3000 characters).' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      configured: false,
      error: 'GEMINI_NOT_CONFIGURED',
      message:
        'The AI Security Assistant requires a GEMINI_API_KEY configured in the server environment (Settings > Secrets).',
    });
    return;
  }

  const { message, language, history } = parsed.data;
  const systemInstruction = [
    'You are the Cyber Shield AI Assistant, a calm, trustworthy, beginner-friendly cybersecurity safety companion.',
    LANGUAGE_INSTRUCTIONS[language],
    'Help users understand phishing attempts, suspicious SMS/WhatsApp messages, online scams, password hygiene, privacy settings, and steps to take after suspected fraud.',
    'Keep responses concise, structured with short bullet points when helpful, and actionable.',
    'STRICT HONESTY & SAFETY RULES:',
    '1. Never claim you live-scanned, checked, or verified a website, phone number, bank account, or financial transaction.',
    '2. Never ask users for passwords, OTPs, PINs, CVVs, or banking credentials, and warn them if they appear to share sensitive details.',
    '3. For suspected financial cyber fraud in India, mention calling the National Cyber Crime Helpline 1930 and reporting at https://cybercrime.gov.in/.',
    '4. Clearly note when advice is general safety guidance rather than an official investigation or legal verdict.',
  ].join('\n');

  const input = [
    ...history.map((m) => ({
      type: (m.role === 'user' ? 'user_input' : 'model_output') as 'user_input' | 'model_output',
      content: [{ type: 'text' as const, text: m.text }],
    })),
    {
      type: 'user_input' as const,
      content: [{ type: 'text' as const, text: message }],
    },
  ];

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: systemInstruction,
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'The AI assistant returned an empty response. Please try again.' });
      return;
    }

    res.json({
      reply,
      configured: true,
      timestamp: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown upstream error';
    console.error('Gemini interaction error:', msg);
    if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
      res.status(503).json({
        configured: false,
        error: 'GEMINI_KEY_INVALID',
        message: 'Please verify your GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
      res.status(429).json({
        error: 'AI assistant quota reached. Please try again shortly or review your billing settings.',
      });
      return;
    }
    res.status(502).json({
      error: 'Unable to reach the AI Security Assistant right now. Please try again shortly.',
    });
  }
});

// Unknown API routes -> 404 JSON
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cyber Shield server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Cyber Shield server:', err);
  process.exit(1);
});
