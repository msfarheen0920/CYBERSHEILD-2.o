import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  VALIDATION_LIMITS,
  type AnalysisSource,
  type IncidentType,
  type Language,
  type RiskLevel,
  type SpamCategory,
  type ThemeMode,
} from './firestoreValidation';

export interface UserProfileRecord {
  ownerId: string;
  displayName: string;
  language: Language;
  theme: ThemeMode;
  alertsEnabled: boolean;
  completedChecklist: string[];
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface ScanRecord {
  id: string;
  ownerId: string;
  url: string;
  hostname: string;
  riskLevel: RiskLevel;
  riskScore: number;
  analysisSource: AnalysisSource;
  summary: string;
  reasons: string[];
  indicators: string[];
  recommendations: string[];
  httpsAvailable: boolean;
  isShortened: boolean;
  threatIntelChecked: boolean;
  createdAtIso: string;
  sourceStorage: 'cloud' | 'local';
}

export interface SpamReportRecord {
  id: string;
  reporterId: string;
  normalizedPhone: string;
  countryCode: string;
  category: SpamCategory;
  summary: string;
  status: 'published';
  createdAtIso: string;
}

export interface IncidentDraftRecord {
  id: string;
  ownerId: string;
  incidentType: IncidentType;
  description: string;
  incidentDate: string;
  details: string;
  evidenceFileName: string;
  status: 'draft' | 'reviewed';
  createdAtIso: string;
}

export interface LearningProgressRecord {
  moduleId: string;
  completed: boolean;
  quizScore: number;
  bestScore: number;
  attempts: number;
}

function makeDocId(prefix: string): string {
  const rand = typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
    : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${rand}`.slice(0, VALIDATION_LIMITS.ID_MAX);
}

function tsToIso(val: unknown): string {
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as Timestamp).toDate === 'function') {
    return (val as Timestamp).toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export async function loadOrCreateUserProfile(
  uid: string,
  fallbackName: string,
  defaults: { language: Language; theme: ThemeMode; completedChecklist: string[] }
): Promise<UserProfileRecord> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfileRecord;
    }
    const cleanName = (fallbackName || 'Cyber Shield User').trim().slice(0, VALIDATION_LIMITS.DISPLAY_NAME_MAX);
    const payload = {
      ownerId: uid,
      displayName: cleanName,
      language: defaults.language,
      theme: defaults.theme,
      alertsEnabled: true,
      completedChecklist: defaults.completedChecklist.slice(0, VALIDATION_LIMITS.LIST_MAX),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return {
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateUserPreferences(
  uid: string,
  prefs: { displayName: string; language: Language; theme: ThemeMode; alertsEnabled: boolean }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: prefs.displayName.trim().slice(0, VALIDATION_LIMITS.DISPLAY_NAME_MAX) || 'User',
      language: prefs.language,
      theme: prefs.theme,
      alertsEnabled: prefs.alertsEnabled,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function updateUserChecklist(uid: string, completedChecklist: string[]): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      completedChecklist: completedChecklist.slice(0, VALIDATION_LIMITS.LIST_MAX),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function fetchUserScans(uid: string): Promise<ScanRecord[]> {
  const path = `users/${uid}/scans`;
  try {
    const q = query(
      collection(db, 'users', uid, 'scans'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        url: data.url,
        hostname: data.hostname,
        riskLevel: data.riskLevel,
        riskScore: data.riskScore,
        analysisSource: data.analysisSource,
        summary: data.summary,
        reasons: Array.isArray(data.reasons) ? data.reasons : [],
        indicators: Array.isArray(data.indicators) ? data.indicators : [],
        recommendations: Array.isArray(data.recommendations) ? data.recommendations : [],
        httpsAvailable: Boolean(data.httpsAvailable),
        isShortened: Boolean(data.isShortened),
        threatIntelChecked: Boolean(data.threatIntelChecked),
        createdAtIso: tsToIso(data.createdAt),
        sourceStorage: 'cloud',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveUserScan(
  uid: string,
  scan: Omit<ScanRecord, 'id' | 'ownerId' | 'createdAtIso' | 'sourceStorage'>
): Promise<ScanRecord> {
  const scanId = makeDocId('scan');
  const path = `users/${uid}/scans/${scanId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'scans', scanId), {
      ownerId: uid,
      url: scan.url.slice(0, VALIDATION_LIMITS.URL_MAX),
      hostname: scan.hostname.slice(0, VALIDATION_LIMITS.HOSTNAME_MAX),
      riskLevel: scan.riskLevel,
      riskScore: Math.min(100, Math.max(0, Number(scan.riskScore))),
      analysisSource: scan.analysisSource,
      summary: scan.summary.slice(0, VALIDATION_LIMITS.SUMMARY_MAX),
      reasons: scan.reasons.slice(0, VALIDATION_LIMITS.LIST_MAX),
      indicators: scan.indicators.slice(0, VALIDATION_LIMITS.LIST_MAX),
      recommendations: scan.recommendations.slice(0, VALIDATION_LIMITS.LIST_MAX),
      httpsAvailable: Boolean(scan.httpsAvailable),
      isShortened: Boolean(scan.isShortened),
      threatIntelChecked: Boolean(scan.threatIntelChecked),
      createdAt: serverTimestamp(),
    });
    return {
      ...scan,
      id: scanId,
      ownerId: uid,
      createdAtIso: new Date().toISOString(),
      sourceStorage: 'cloud',
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteUserScan(uid: string, scanId: string): Promise<void> {
  const path = `users/${uid}/scans/${scanId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'scans', scanId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function searchSpamReportsByPhone(normalizedPhone: string): Promise<SpamReportRecord[]> {
  const path = 'spamReports';
  try {
    const q = query(
      collection(db, 'spamReports'),
      where('status', '==', 'published'),
      where('normalizedPhone', '==', normalizedPhone),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        reporterId: data.reporterId,
        normalizedPhone: data.normalizedPhone,
        countryCode: data.countryCode,
        category: data.category,
        summary: data.summary,
        status: 'published',
        createdAtIso: tsToIso(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createSpamReport(
  uid: string,
  payload: { normalizedPhone: string; countryCode: string; category: SpamCategory; summary: string }
): Promise<SpamReportRecord> {
  const reportId = makeDocId('spam');
  const path = `spamReports/${reportId}`;
  try {
    await setDoc(doc(db, 'spamReports', reportId), {
      reporterId: uid,
      normalizedPhone: payload.normalizedPhone,
      countryCode: payload.countryCode,
      category: payload.category,
      summary: payload.summary.trim().slice(0, VALIDATION_LIMITS.SPAM_SUMMARY_MAX),
      status: 'published',
      createdAt: serverTimestamp(),
    });
    return {
      id: reportId,
      reporterId: uid,
      normalizedPhone: payload.normalizedPhone,
      countryCode: payload.countryCode,
      category: payload.category,
      summary: payload.summary.trim().slice(0, VALIDATION_LIMITS.SPAM_SUMMARY_MAX),
      status: 'published',
      createdAtIso: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchUserIncidents(uid: string): Promise<IncidentDraftRecord[]> {
  const path = `users/${uid}/incidents`;
  try {
    const q = query(
      collection(db, 'users', uid, 'incidents'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        incidentType: data.incidentType,
        description: data.description,
        incidentDate: data.incidentDate,
        details: data.details,
        evidenceFileName: data.evidenceFileName,
        status: data.status,
        createdAtIso: tsToIso(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveUserIncident(
  uid: string,
  payload: {
    incidentType: IncidentType;
    description: string;
    incidentDate: string;
    details: string;
    evidenceFileName: string;
  }
): Promise<IncidentDraftRecord> {
  const incidentId = makeDocId('inc');
  const path = `users/${uid}/incidents/${incidentId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'incidents', incidentId), {
      ownerId: uid,
      incidentType: payload.incidentType,
      description: payload.description.trim().slice(0, VALIDATION_LIMITS.INCIDENT_DESC_MAX),
      incidentDate: payload.incidentDate.slice(0, 32),
      details: payload.details.trim().slice(0, VALIDATION_LIMITS.INCIDENT_DETAILS_MAX),
      evidenceFileName: payload.evidenceFileName.trim().slice(0, VALIDATION_LIMITS.EVIDENCE_FILENAME_MAX),
      status: 'draft',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: incidentId,
      ownerId: uid,
      incidentType: payload.incidentType,
      description: payload.description.trim().slice(0, VALIDATION_LIMITS.INCIDENT_DESC_MAX),
      incidentDate: payload.incidentDate.slice(0, 32),
      details: payload.details.trim().slice(0, VALIDATION_LIMITS.INCIDENT_DETAILS_MAX),
      evidenceFileName: payload.evidenceFileName.trim().slice(0, VALIDATION_LIMITS.EVIDENCE_FILENAME_MAX),
      status: 'draft',
      createdAtIso: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteUserIncident(uid: string, incidentId: string): Promise<void> {
  const path = `users/${uid}/incidents/${incidentId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'incidents', incidentId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function fetchLearningProgress(uid: string): Promise<Record<string, LearningProgressRecord>> {
  const path = `users/${uid}/progress`;
  try {
    const q = query(
      collection(db, 'users', uid, 'progress'),
      where('ownerId', '==', uid),
      limit(30)
    );
    const snap = await getDocs(q);
    const map: Record<string, LearningProgressRecord> = {};
    for (const d of snap.docs) {
      const data = d.data();
      map[d.id] = {
        moduleId: data.moduleId,
        completed: Boolean(data.completed),
        quizScore: Number(data.quizScore || 0),
        bestScore: Number(data.bestScore || 0),
        attempts: Number(data.attempts || 0),
      };
    }
    return map;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveLearningProgress(
  uid: string,
  progress: LearningProgressRecord,
  existsAlready: boolean
): Promise<void> {
  const path = `users/${uid}/progress/${progress.moduleId}`;
  const ref = doc(db, 'users', uid, 'progress', progress.moduleId);
  try {
    if (existsAlready) {
      await updateDoc(ref, {
        completed: progress.completed,
        quizScore: progress.quizScore,
        bestScore: progress.bestScore,
        attempts: progress.attempts,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        moduleId: progress.moduleId,
        completed: progress.completed,
        quizScore: progress.quizScore,
        bestScore: progress.bestScore,
        attempts: progress.attempts,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, existsAlready ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}
