/* Local-only data layer for the Model Competitions page.
   Reads admin-created competitions from the shared local tables and persists
   the model's own participation, claims, and notes under
   minicookies_model_competitions_* keys. No network, no Supabase calls. */

export interface LocalCompetition {
  id: string;
  title: string;
  metric_type: string;
  target_value: number;
  start_date: string;
  end_date: string;
  reward_tier: string;
  eligible_creators: string[];
  status: string;
}

export interface LocalProgressRow {
  id: string;
  competition_id: string;
  creator_id: string;
  progress_value: number;
  reward_claimed: boolean;
}

export interface LocalCreatorRow {
  id: string;
  display_name: string;
}

export interface CompetitionNote {
  id: string;
  title: string;
  body: string;
  created_at: string;
}

const MODEL_PREFIX = 'minicookies_model_competitions_';

function readArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function loadLocalCompetitions(): LocalCompetition[] {
  return readArray<LocalCompetition>('minicookies_competitions');
}

export function loadLocalProgress(): LocalProgressRow[] {
  return readArray<LocalProgressRow>('minicookies_competition_progress');
}

export function loadLocalCreators(): LocalCreatorRow[] {
  return readArray<LocalCreatorRow>('minicookies_creators');
}

function modelKey(creatorId: string, name: string): string {
  return MODEL_PREFIX + creatorId + '_' + name;
}

export function loadJoined(creatorId: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(modelKey(creatorId, 'joined'));
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

export function saveJoined(creatorId: string, joined: Record<string, boolean>): boolean {
  try {
    window.localStorage.setItem(modelKey(creatorId, 'joined'), JSON.stringify(joined));
    return true;
  } catch {
    return false;
  }
}

export function loadClaims(creatorId: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(modelKey(creatorId, 'claims'));
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

export function saveClaims(creatorId: string, claims: Record<string, boolean>): boolean {
  try {
    window.localStorage.setItem(modelKey(creatorId, 'claims'), JSON.stringify(claims));
    return true;
  } catch {
    return false;
  }
}

export function loadNotes(creatorId: string): CompetitionNote[] {
  return readArray<CompetitionNote>(modelKey(creatorId, 'notes'));
}

export function saveNotes(creatorId: string, notes: CompetitionNote[]): boolean {
  try {
    window.localStorage.setItem(modelKey(creatorId, 'notes'), JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}

export function creatorName(id: string, creators: LocalCreatorRow[]): string {
  return creators.find((c) => c.id === id)?.display_name ?? 'Unknown Creator';
}

export function fmtDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return date;
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function fmtMetricValue(value: number, metricType: string): string {
  if (metricType === 'Total Tokens') return Math.round(value).toLocaleString('en-US');
  if (metricType === 'Gross Revenue (USD)')
    return '$' + Math.round(value).toLocaleString('en-US');
  if (metricType === 'Streaming Hours')
    return value.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' hrs';
  return Math.round(value).toLocaleString('en-US') + ' shifts';
}

export function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
    return crypto.randomUUID();
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
