// Drives the timer markup in ConverterWidget.astro (#afk-timer*). The arithmetic is in cook-timer.ts.
import type { Dictionary } from '../i18n/types';
import {
  extendTimer,
  finishCue,
  formatLeft,
  MINUTE,
  parseTimer,
  pauseTimer,
  resumeTimer,
  startTimer,
  timeLeft,
  timerPhase,
  type TimerPlan,
  type TimerState,
} from './cook-timer';

const STORE_KEY = 'aft-timer';

/** How long the end alarm repeats, unless the timer is closed first. */
const RING_MS = 2 * MINUTE;
const RING_EVERY_MS = 4_000;

/**
 * Alert sounds, booked ahead on the audio clock. A background tab's setInterval can be slowed to once a
 * minute; sounds already booked still play on time. The audio clock stops whenever the browser suspends
 * audio (a phone call, a locked screen, a reload), so everything is booked again when it runs again.
 */
function createAlarm(onChange: () => void) {
  let ctx: AudioContext | null = null;
  let out: GainNode | null = null;
  let chirp = false;

  const beep = (at: number) => {
    const osc = ctx!.createOscillator();
    const env = ctx!.createGain();
    osc.frequency.value = 880;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.4, at + 0.02);
    env.gain.setValueAtTime(0.4, at + 0.18);
    env.gain.linearRampToValueAtTime(0, at + 0.24);
    osc.connect(env).connect(out!);
    osc.start(at);
    osc.stop(at + 0.25);
  };

  const cancel = () => {
    out?.disconnect();
    out = null;
  };

  const ready = () => ctx?.state === 'running';

  return {
    cancel,
    /** False only when sound exists but the browser is holding it back until the page is touched. */
    audible: () => ready() || typeof AudioContext === 'undefined',
    /** One beep with the next booking, so the cook hears at the start that sound works. */
    chirpNext: () => void (chirp = true),
    /** Two beeps per cue; four at a time for the end, repeated for RING_MS. Replaces anything booked before. */
    book(state: TimerState, now: number) {
      cancel();
      if (state.endsAt === null) return;
      try {
        if (!ctx) {
          ctx = new AudioContext();
          ctx.addEventListener('statechange', onChange);
        }
        if (!ready()) {
          // onChange books once the audio clock is moving.
          ctx.resume().catch(() => {});
          return;
        }
        out = ctx.createGain();
        out.connect(ctx.destination);
        const at = (ms: number) => ctx!.currentTime + ms / 1000;
        if (chirp) beep(at(50));
        chirp = false;
        const elapsed = state.totalMs - timeLeft(state, now);
        for (const cue of state.cues) {
          const wait = cue.minute * MINUTE - elapsed;
          if (wait > 0) [0, 0.35].forEach((d) => beep(at(wait) + d));
        }
        // From the end of the cook, or from now when it ended while sound was off: at least once.
        const end = state.endsAt - now;
        const first = Math.max(0, end);
        for (let ms = first; ms === first || ms < end + RING_MS; ms += RING_EVERY_MS) {
          for (let i = 0; i < 4; i++) beep(at(ms) + i * 0.35);
        }
      } catch {
        // No Web Audio: the timer still shows every cue on the page and in the tab title.
      }
    },
  };
}

export function createCookTimer(dict: Dictionary['widgetTools']['timer']) {
  const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const startBtn = el<HTMLButtonElement>('afk-timer-start');
  const panel = el('afk-timer');
  const heading = el('afk-timer-heading');
  const note = el('afk-timer-note');
  const ackBtn = el<HTMLButtonElement>('afk-timer-ack');
  const leftEl = el('afk-timer-left');
  const cueEl = el('afk-timer-cue');
  const pauseBtn = el<HTMLButtonElement>('afk-timer-pause');
  const addBtn = el<HTMLButtonElement>('afk-timer-add');
  const stopBtn = el<HTMLButtonElement>('afk-timer-stop');
  const alarm = createAlarm(() => {
    if (state) alarm.book(state, Date.now());
    render();
  });
  const pageTitle = document.title;

  let plan: TimerPlan | null = null;
  let state: TimerState | null = null;
  let tick: ReturnType<typeof setInterval> | undefined;
  let wakeLock: WakeLockSentinel | null = null;
  let locking = false;
  /** The cue or finish last shown, so the phone vibrates once for each. */
  let shown: string | null = null;

  const isRunning = () => state !== null && state.endsAt !== null && timeLeft(state, Date.now()) > 0;

  // Phones dim the screen in the middle of a cook, which silences the page. Released as soon as it is not needed.
  async function syncWakeLock() {
    if (isRunning() && document.visibilityState === 'visible') {
      if (locking || (wakeLock && !wakeLock.released)) return;
      locking = true;
      try {
        const lock = await navigator.wakeLock?.request('screen');
        if (!lock) return;
        if (isRunning()) wakeLock = lock;
        else void lock.release();
      } catch {
        // Refused (battery saver, for example): the timer itself does not depend on it.
      } finally {
        locking = false;
      }
    } else {
      void wakeLock?.release();
      wakeLock = null;
    }
  }

  function cueText(now: number): string {
    const phase = timerPhase(state!, now);
    if (phase.kind === 'done') return dict.done;
    if (phase.kind === 'cue') return dict[phase.cue.kind];
    if (!phase.cue) return dict.nextDone;
    const template = { check: dict.nextCheckTemplate, shake: dict.nextShakeTemplate, flip: dict.nextFlipTemplate }[phase.cue.kind];
    return template.replace('{n}', String(phase.cue.minute));
  }

  function render() {
    const now = Date.now();
    startBtn.hidden = state !== null || plan === null;
    if (plan) startBtn.textContent = dict.startTemplate.replace('{n}', String(plan.minutes));
    panel.hidden = state === null;
    if (!state) {
      shown = null;
      document.title = pageTitle;
      return;
    }
    const left = timeLeft(state, now);
    const current = timerPhase(state, now);
    const phase = current.kind;
    const showing = current.kind === 'cue' ? `cue ${current.cue.minute}` : phase;
    if (shown !== null && shown !== showing && phase !== 'next') navigator.vibrate?.([300, 150, 300]);
    shown = showing;
    heading.textContent = state.label ? `${dict.heading}: ${state.label}` : dict.heading;
    note.textContent = isRunning() && !alarm.audible() ? dict.soundOff : dict.keepOpen;
    const text = cueText(now);
    leftEl.textContent = formatLeft(left);
    // A live region: write it only when the message changes, or it is read out every second.
    if (cueEl.textContent !== text) cueEl.textContent = text;
    panel.dataset.phase = phase;
    // A button about to hide hands the focus on, so a keyboard user is not sent back to the top of the page.
    const focused = document.activeElement;
    if (phase === 'done' && (focused === pauseBtn || focused === ackBtn)) stopBtn.focus();
    else if (phase !== 'cue' && focused === ackBtn) pauseBtn.focus();
    ackBtn.hidden = phase !== 'cue';
    pauseBtn.hidden = phase === 'done';
    pauseBtn.textContent = state.endsAt === null ? dict.resume : dict.pause;
    stopBtn.textContent = phase === 'done' ? dict.close : dict.stop;
    document.title = `${phase === 'next' ? formatLeft(left) : text} · ${pageTitle}`;
    if (phase === 'done') {
      clearInterval(tick);
      void syncWakeLock();
    }
  }

  /** Every change of state goes through here: store it, rebook the sounds, restart the clock. */
  function set(next: TimerState | null) {
    state = next;
    try {
      if (state) sessionStorage.setItem(STORE_KEY, JSON.stringify(state));
      else sessionStorage.removeItem(STORE_KEY);
    } catch {
      // Storage off: the timer runs, it just does not survive a reload.
    }
    clearInterval(tick);
    if (state) alarm.book(state, Date.now());
    else alarm.cancel();
    if (isRunning()) tick = setInterval(render, 250);
    render();
    void syncWakeLock();
  }

  startBtn.addEventListener('click', () => {
    if (!plan) return;
    alarm.chirpNext();
    set(startTimer(plan, Date.now()));
    // Not a button: a second Enter or tap must not pause the cook it just started.
    heading.focus();
  });
  ackBtn.addEventListener('click', () => {
    if (state) set(finishCue(state, Date.now()));
  });
  pauseBtn.addEventListener('click', () => {
    if (state) set(state.endsAt === null ? resumeTimer(state, Date.now()) : pauseTimer(state, Date.now()));
  });
  addBtn.addEventListener('click', () => {
    if (state) set(extendTimer(state, MINUTE, Date.now()));
  });
  stopBtn.addEventListener('click', () => {
    set(null);
    startBtn.focus();
  });
  document.addEventListener('visibilitychange', () => {
    if (state) {
      // The audio clock may have stood still while the page was away: book from the real time again.
      if (document.visibilityState === 'visible') alarm.book(state, Date.now());
      render();
    }
    void syncWakeLock();
  });
  // Browsers hold audio back until the page is touched, and a scroll does not count: keep trying until it plays.
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) {
    document.addEventListener(type, () => {
      if (state && !alarm.audible()) alarm.book(state, Date.now());
    });
  }

  // A cook in progress survives a reload, or a move to another converter page in the same tab.
  let stored: string | null = null;
  try {
    stored = sessionStorage.getItem(STORE_KEY);
  } catch {
    // Storage off.
  }
  const restored = parseTimer(stored, Date.now());
  if (restored) set(restored);

  return {
    /** The converter's current result. It only changes what the start button offers, never a running timer. */
    setPlan(next: TimerPlan | null) {
      plan = next;
      render();
    },
  };
}
