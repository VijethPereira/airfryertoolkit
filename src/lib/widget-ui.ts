// Page behaviour both converter widgets share: the copy-link button and the input-limit messages.
import type { Dictionary } from '../i18n/types';
import { isValidMinutes, isValidTemp, MINUTES_RANGE, tempRange, type TempUnit } from './converter';

/** `prefix` is the widget's id prefix: "afk" (forward) or "afo" (reverse). `link` builds the URL to share. */
export function setupCopyLink(prefix: string, dict: Dictionary['widgetTools'], link: () => string) {
  const button = document.getElementById(`${prefix}-copy`) as HTMLButtonElement;
  const status = document.getElementById(`${prefix}-copy-status`)!;
  let clear: ReturnType<typeof setTimeout> | undefined;

  button.addEventListener('click', async () => {
    const url = link();
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = dict.linkCopied;
    } catch {
      // Clipboard blocked: put the link where it can be copied by hand.
      history.replaceState(null, '', url);
      status.textContent = dict.linkManual;
    }
    clearTimeout(clear);
    clear = setTimeout(() => (status.textContent = ''), 4000);
  });
  /** Off while there is no result: the link would open on something else than the sender sees. */
  return { allow: (on: boolean) => void (button.disabled = !on) };
}

/**
 * Says why the result is "—". The message waits until the field is left, because "4" on the way to
 * "400" is not a mistake, and goes as soon as the figure is usable. An empty field is not an error.
 */
export function setupRangeMessages(prefix: string, dict: Dictionary['widgetTools'], unit: () => TempUnit) {
  const field = (name: 'temp' | 'time', valid: (v: number) => boolean, message: () => string) => {
    const input = document.getElementById(`${prefix}-${name}`) as HTMLInputElement;
    const error = document.getElementById(`${prefix}-${name}-error`)!;
    const wrong = () => input.validity.badInput || (input.value !== '' && !valid(parseFloat(input.value)));
    const show = (on: boolean) => {
      const text = on ? message() : '';
      if (error.textContent !== text) error.textContent = text;
      error.hidden = !on;
      if (on) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    };
    input.addEventListener('change', () => show(wrong()));
    input.addEventListener('input', () => !wrong() && show(false));
    return () => !error.hidden && show(wrong());
  };

  const temp = field(
    'temp',
    (v) => isValidTemp(v, unit()),
    () => {
      const { min, max } = tempRange(unit());
      return dict.tempRangeTemplate.replace('{min}', String(min)).replace('{max}', String(max)).replace('{unit}', unit());
    },
  );
  field('time', isValidMinutes, () =>
    dict.timeRangeTemplate.replace('{min}', String(MINUTES_RANGE.min)).replace('{max}', String(MINUTES_RANGE.max)),
  );
  /** Call after the unit changes: the limits, and whether the figure is inside them, change with it. */
  return { recheckTemp: temp };
}
