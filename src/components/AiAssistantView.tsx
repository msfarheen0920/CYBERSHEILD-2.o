import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, RotateCcw, AlertTriangle, Info, User } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { Language } from '../lib/firestoreValidation';

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface AiAssistantViewProps {
  t: TranslationDict;
  language: Language;
  geminiConfigured: boolean | null;
}

export function AiAssistantView({ t, language, geminiConfigured }: AiAssistantViewProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unconfiguredMsg, setUnconfiguredMsg] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || sending) return;

    setError(null);
    setUnconfiguredMsg(null);
    const userMsg: ChatMsg = { role: 'user', text: clean, timestamp: new Date().toISOString() };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          language,
          history: messages.slice(-12).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await response.json();

      if (response.status === 503 && data?.configured === false) {
        setUnconfiguredMsg(data?.message || t.assistant.notConfiguredBody);
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      if (!response.ok) {
        setError(data?.error || 'Could not reach the AI Security Assistant.');
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      const botMsg: ChatMsg = {
        role: 'assistant',
        text: data.reply,
        timestamp: data.timestamp || new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setError('Network error while contacting the AI Security Assistant.');
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080D1B] dark:text-white">
            {t.assistant.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.assistant.subtitle}
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors self-start shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            {t.assistant.resetChat}
          </button>
        )}
      </header>

      <div className="cyber-glass rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        <Info className="w-4 h-4 text-[#2563FF] dark:text-[#00E5FF] shrink-0 mt-0.5" />
        <span>{t.assistant.disclaimer}</span>
      </div>

      {(geminiConfigured === false || unconfiguredMsg) && (
        <div
          role="alert"
          className="rounded-2xl p-5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100 flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-[#FFD43B] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-semibold">{t.assistant.notConfiguredTitle}</p>
            <p className="text-sm leading-relaxed">{unconfiguredMsg || t.assistant.notConfiguredBody}</p>
          </div>
        </div>
      )}

      {/* Chat panel */}
      <section className="cyber-glass cyber-neon-border rounded-2xl flex flex-col h-[520px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center max-w-xl mx-auto space-y-6">
              <div className="space-y-2">
                <Bot className="w-10 h-10 mx-auto text-[#2563FF] dark:text-[#00E5FF]" />
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.assistant.emptyGreeting}
                </p>
              </div>
              <div className="w-full space-y-2 text-left">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.assistant.suggestedTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {t.assistant.suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="p-3 rounded-xl text-left text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-[#080D1B]/80 border border-slate-200 dark:border-slate-800 hover:border-[#2563FF] dark:hover:border-[#00E5FF] transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-[#2563FF]/12 text-[#2563FF] dark:text-[#00E5FF] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    msg.role === 'user'
                      ? 'bg-[#2563FF] text-white'
                      : 'bg-slate-100 dark:bg-[#080D1B] border border-slate-200 dark:border-slate-800 text-[#080D1B] dark:text-slate-100'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {sending && (
            <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <div className="w-8 h-8 rounded-lg bg-[#2563FF]/12 text-[#2563FF] dark:text-[#00E5FF] flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <span>{t.assistant.thinking}</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {error && (
          <div role="alert" className="px-5 py-2 bg-red-50 dark:bg-red-950/50 text-xs text-red-700 dark:text-red-300 border-t border-red-200 dark:border-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <label htmlFor="ai-chat-input" className="sr-only">
            {t.assistant.inputPlaceholder}
          </label>
          <input
            id="ai-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.inputPlaceholder}
            maxLength={3000}
            className="flex-1 px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#080D1B] border border-slate-300 dark:border-slate-700 text-[#080D1B] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563FF]"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563FF] text-white text-sm font-semibold hover:bg-blue-600 disabled:opacity-50 transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.assistant.sendBtn}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
