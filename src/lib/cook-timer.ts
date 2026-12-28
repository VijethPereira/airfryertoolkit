// Cook timer, without the DOM (the UI is in cook-timer-ui.ts). Everything shown is derived from the clock,
// not from counted ticks, so a throttled background tab or a reload lands on the right second.

export type CueKind = 'check' | 'shake' | 'flip';

export interface Cue {
  minute: number;
  kind: CueKind;
}

export interface TimerPlan {
  minutes: number;
  cues: Cue[];
}

export interface TimerState {
  totalMs: number;
  cues: Cue[];
  /** Clock time the cook ends, or null while paused. */
  endsAt: number | null;
  /** Time left while paused. */
  leftMs: number;
}

export const MINUTE = 60_000;

/** The converter's result as a plan. A shake or flip replaces a check due at the same minute. */
export function planTimer(
  minutes: number | null,
  checkAt: number | null,
  turns: { kind: 'shake' | 'flip'; at: number[] } | null = null,
): TimerPlan | null {
  if (minutes === null) return null;
  const byMinute = new Map<number, CueKind>();
  if (checkAt !== null) byMinute.set(checkAt, 'check');
  for (const at of turns?.at ?? []) byMinute.set(at, turns!.kind);
  const cues = [...byMinute]
    .map(([minute, kind]) => ({ minute, kind }))
    .filter((c) => c.minute > 0 && c.minute < minutes)
    .sort((a, b) => a.minute - b.minute);
  return { minutes, cues };
}

export const startTimer = (plan: TimerPlan, now: number): TimerState => ({
  totalMs: plan.minutes * MINUTE,
  cues: plan.cues,
  endsAt: now + plan.minutes * MINUTE,
  leftMs: plan.minutes * MINUTE,
});

export const timeLeft = (s: TimerState, now: number): number => Math.max(0, s.endsAt === null ? s.leftMs : s.endsAt - now);

export const pauseTimer = (s: TimerState, now: number): TimerState => ({ ...s, leftMs: timeLeft(s, now), endsAt: null });

export const resumeTimer = (s: TimerState, now: number): TimerState => ({ ...s, endsAt: now + s.leftMs });

/** Adds time to the end. Cues keep their minute, and a finished cook starts running again. */
export function extendTimer(s: TimerState, ms: number, now: number): TimerState {
  const leftMs = timeLeft(s, now) + ms;
  return { ...s, totalMs: s.totalMs + ms, leftMs, endsAt: s.endsAt === null ? null : now + leftMs };
}

export type TimerPhase = { kind: 'done' } | { kind: 'cue'; cue: Cue } | { kind: 'next'; cue: Cue | null };

/** What to tell the cook: a cue is "now" for one minute after it falls due, then the next one is announced. */
export function timerPhase(s: TimerState, now: number): TimerPhase {
  const left = timeLeft(s, now);
  if (left === 0) return { kind: 'done' };
  const elapsed = s.totalMs - left;
  const due = s.cues.filter((c) => c.minute * MINUTE <= elapsed).pop();
  if (due && elapsed < (due.minute + 1) * MINUTE) return { kind: 'cue', cue: due };
  return { kind: 'next', cue: s.cues.find((c) => c.minute * MINUTE > elapsed) ?? null };
}

/** m:ss, or h:mm:ss from one hour. Rounds up, so 0:00 only ever means finished. */
export function formatLeft(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(total % 60)}` : `${m}:${pad(total % 60)}`;
}

/** A finished timer is dropped after this long, so an old tab does not reopen on last night's dinner. */
const STALE_MS = 60 * MINUTE;

/** Reads a stored timer back. Returns null for anything that is not a timer, or one that ended long ago. */
export function parseTimer(raw: string | null, now: number): TimerState | null {
  try {
    const s = JSON.parse(raw ?? 'null') as TimerState | null;
    if (!s || !Number.isFinite(s.totalMs) || !Number.isFinite(s.leftMs) || !Array.isArray(s.cues)) return null;
    if (s.endsAt !== null && !Number.isFinite(s.endsAt)) return null;
    if (s.endsAt !== null && now - s.endsAt > STALE_MS) return null;
    const kinds: CueKind[] = ['check', 'shake', 'flip'];
    return { ...s, cues: s.cues.filter((c) => Number.isFinite(c?.minute) && kinds.includes(c.kind)) };
  } catch {
    return null;
  }
}
