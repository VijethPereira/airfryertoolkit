import { test, expect, type Page } from '@playwright/test';
import {
  cappedNote,
  computeAirFryerSetting,
  computeAirFryerSettingFromFrozen,
  computeOvenSetting,
  FOOD_TURNS,
  MINUTES_RANGE,
  tempRange,
  turnMinutes,
} from '../../src/lib/converter';
import { extendTimer, finishCue, formatLeft, MINUTE, parseTimer, pauseTimer, planTimer, resumeTimer, startTimer, timeLeft, timerPhase } from '../../src/lib/cook-timer';
import { PRESETS, type FoodPreset } from '../../src/data/presets';
import { presetPath, presetTurns } from '../../src/lib/presets';
import { readSettings, settingsUrl } from '../../src/lib/widget-settings';
import { getDictionary } from '../../src/i18n/dictionaries';
import { LOCALES, RECIPE_UNIT } from '../../src/i18n/locales';
import { localizedPath } from '../../src/i18n/utils';

const en = getDictionary('en');
const fToOven = { unit: 'F', food: 'general', style: 'basket' } as const;

test.describe('input limits', () => {
  test('the engine answers only inside 100–600°F and 1–720 minutes', () => {
    for (const ovenTemp of [NaN, -5, 20, 99, 601, 4000]) {
      expect(computeAirFryerSetting({ ...fToOven, ovenTemp, ovenMinutes: 20 }).outF, String(ovenTemp)).toBeNull();
      expect(computeOvenSetting({ ...fToOven, airFryerTemp: ovenTemp, airFryerMinutes: 20 }).outF, String(ovenTemp)).toBeNull();
    }
    for (const ovenMinutes of [NaN, -10, 0, 721]) {
      expect(computeAirFryerSetting({ ...fToOven, ovenTemp: 400, ovenMinutes }).outMinutes, String(ovenMinutes)).toBeNull();
      expect(computeOvenSetting({ ...fToOven, airFryerTemp: 400, airFryerMinutes: ovenMinutes }).outMinutes, String(ovenMinutes)).toBeNull();
    }
    for (const unit of ['F', 'C'] as const) {
      const { min, max } = tempRange(unit);
      for (const ovenTemp of [min, max]) expect(computeAirFryerSetting({ ...fToOven, unit, ovenTemp, ovenMinutes: MINUTES_RANGE.max }).outF).not.toBeNull();
    }
    expect(computeOvenSetting({ ...fToOven, airFryerTemp: 4000, airFryerMinutes: 20 }).ceilingAmbiguous).toBe(false);
  });

  for (const [path, p] of [['/oven-to-air-fryer', 'afk'], ['/air-fryer-to-oven', 'afo']] as const) {
    test(`${path} explains a figure outside the limits after the field is left, not while typing`, async ({ page }) => {
      await page.goto(path);
      const temp = page.locator(`#${p}-temp`);
      const error = page.locator(`#${p}-temp-error`);
      await temp.fill('20');
      await expect(page.locator(`#${p}-out-main`)).toHaveText('—');
      await expect(error).toBeHidden();
      await temp.blur();
      await expect(error).toHaveText('Enter a temperature from 100 to 600°F.');
      await expect(temp).toHaveAttribute('aria-invalid', 'true');
      await temp.fill('375');
      await expect(error).toBeHidden();
      await expect(temp).not.toHaveAttribute('aria-invalid');

      await page.locator(`#${p}-time`).fill('0');
      await page.locator(`#${p}-time`).blur();
      await expect(page.locator(`#${p}-out-time`)).toHaveText('—');
      await expect(page.locator(`#${p}-time-error`)).toHaveText('Enter a time from 1 to 720 minutes.');
      await page.locator(`#${p}-time`).fill('');
      await expect(page.locator(`#${p}-time-error`)).toBeHidden();
    });
  }
});

test.describe('units', () => {
  test('the limit note names the ceiling in the unit in use', async ({ page }) => {
    const note = (unit: 'F' | 'C', maxF?: number) => cappedNote('{unit} {ceiling}', 'X', { ceiling: maxF ? 390 : 400 }, unit, maxF);
    expect([note('F'), note('C'), note('F', 392), note('C', 392)]).toEqual(['X 400°F', 'X 200°C', 'X 390°F', 'X 200°C']);
    for (const { code } of LOCALES) {
      const d = getDictionary(code);
      for (const t of [d.converter.cappedNoteTemplate, d.reverseConverter.ambiguousCeilingNoteTemplate, d.reverseConvectionConverter.ambiguousCeilingNoteTemplate]) {
        expect(t, code).toContain('{ceiling}');
        expect(t, code).not.toMatch(/°[FC]/);
      }
    }

    await page.goto('/oven-to-air-fryer');
    await page.locator('#afk-unit-c').click();
    await page.locator('#afk-temp').fill('250');
    await expect(page.locator('#afk-capped-text')).toContainText('200°C');
    await expect(page.locator('#afk-capped-text')).not.toContainText('°F');
  });

  for (const { code } of LOCALES) {
    test(`${code}: the converters open in the locale's own unit, before and after the script runs`, async ({ page, request }) => {
      for (const [path, p] of [['/', 'afk'], ['/oven-to-air-fryer', 'afk'], ['/frozen', 'afk'], ['/air-fryer-to-oven', 'afo']] as const) {
        const url = localizedPath(code, path);
        const id = `${p}-unit-${RECIPE_UNIT[code].toLowerCase()}`;
        expect(await (await request.get(url)).text(), url).toMatch(new RegExp(`id="${id}"[^>]*aria-pressed="true"`));
        await page.goto(url);
        await expect(page.locator(`#${id}`)).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator(`#${p}-out-main`)).toContainText(`°${RECIPE_UNIT[code]}`);
      }
    });
  }

  test('the chosen unit and style are remembered; the recipe is not, and a page about one temperature keeps its own', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    await page.locator('#afk-unit-c').click();
    await page.locator('#afk-style-oven').click();
    await page.locator('#afk-temp').fill('230');

    await page.goto('/air-fryer-to-oven');
    await expect(page.locator('#afo-temp')).toHaveValue('190');
    await expect(page.locator('#afo-unit-c')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#afo-style-oven')).toHaveAttribute('aria-pressed', 'true');

    await page.goto('/oven-to-air-fryer');
    await expect(page.locator('#afk-temp')).toHaveValue('200');

    await page.goto('/400-to-air-fryer');
    await expect(page.locator('#afk-temp')).toHaveValue('400');
    await expect(page.locator('#afk-unit-f')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#afk-style-oven')).toHaveAttribute('aria-pressed', 'true');
  });

  test('a food page opens in the saved unit on its own setting, and switching units keeps it', async ({ page }) => {
    for (const slug of ['chicken-wings', 'steak', 'potato-wedges', 'baked-potato'] as const) {
      const p = (PRESETS as readonly FoodPreset[]).find((x) => x.slug === slug)!;
      await page.goto(presetPath(slug));
      const answer = await page.locator('#pr-answer').innerText();
      for (const unit of ['c', 'f', 'c'] as const) {
        await page.locator(`#afk-unit-${unit}`).click();
        expect(answer).toContain(await page.locator('#afk-out-main').innerText());
        await expect(page.locator('#afk-out-time')).toHaveText(String(p.minutes));
      }
      await page.reload(); // °C is now the saved unit
      await expect(page.locator('#afk-unit-c')).toHaveAttribute('aria-pressed', 'true');
      expect(answer).toContain(await page.locator('#afk-out-main').innerText());
      await page.locator('#afk-unit-f').click();
    }
  });

  test('the link button is off while there is no result, and "min" stays beside its number', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const [path, id] of [['/de/air-fryer/chicken-breast', 'afk'], ['/air-fryer-to-oven', 'afo']] as const) {
      await page.goto(path);
      const time = (await page.locator(`#${id}-out-time`).boundingBox())!;
      const min = (await page.locator(`.result-when .result-alt`).boundingBox())!;
      expect(min.x).toBeGreaterThan(time.x);
      expect(Math.abs(min.y + min.height - time.y - time.height)).toBeLessThan(12);
      await page.locator(`#${id}-temp`).fill('5');
      await expect(page.locator(`#${id}-copy`)).toBeDisabled();
      await page.locator(`#${id}-temp`).fill('200');
      await expect(page.locator(`#${id}-copy`)).toBeEnabled();
    }
  });

  test('broken stored settings leave the page defaults', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    for (const bad of ['{', 'null', '[]', '{"unit":"K","style":7}']) {
      await page.addInitScript((v) => localStorage.setItem('aft-kitchen', v), bad);
      await page.addInitScript((v) => sessionStorage.setItem('aft-timer', v), bad);
      await page.goto('/oven-to-air-fryer');
      await expect(page.locator('#afk-out-main')).toHaveText('375°F');
      await expect(page.locator('#afk-timer')).toBeHidden();
    }
    expect(errors).toEqual([]);
  });
});

test.describe('the chosen side of a toggle stands out', () => {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(colorScheme, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/oven-to-air-fryer');
      const look = (id: string) => page.locator(id).evaluate((e) => {
        const s = getComputedStyle(e);
        return { bg: s.backgroundColor, border: s.borderTopColor, track: getComputedStyle(e.parentElement!).backgroundColor };
      });
      const on = await look('#afk-style-basket');
      const off = await look('#afk-style-oven');
      // The unselected side is bare track; the selected one has its own fill and border.
      expect(off.bg).toBe('rgba(0, 0, 0, 0)');
      expect(off.border).toBe('rgba(0, 0, 0, 0)');
      expect(on.bg).not.toBe('rgba(0, 0, 0, 0)');
      expect(on.bg).not.toBe(on.track);
      const lum = (rgb: string) => {
        const [r, g, b] = rgb.match(/[\d.]+/g)!.map(Number).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const [hi, lo] = [lum(on.border), lum(on.track)].sort((a, b) => b - a);
      expect((hi + 0.05) / (lo + 0.05)).toBeGreaterThanOrEqual(3);
    });
  }
});

test.describe('share links', () => {
  test('a link reads back to the same settings, and bad values are ignored', () => {
    const s = { temp: 230, unit: 'C', minutes: 20, food: 'wings', style: 'oven', pack: 'fan', model: 'x y&z' } as const;
    expect(readSettings(new URL(settingsUrl('https://a.test', '/frozen', s)).search)).toEqual(s);
    const bad = readSettings('?temp=9999&unit=F&t=0&style=pan&pack=1');
    expect([bad.temp, bad.minutes, bad.style, bad.pack]).toEqual([undefined, undefined, undefined, undefined]);
    // No unit, no temperature: 200 could be either.
    expect(readSettings('?temp=200').temp).toBeUndefined();
    expect(readSettings('?temp=&unit=F&t=').temp).toBeUndefined();
  });

  const copied = async (page: Page, p: string) => {
    await page.locator(`#${p}-copy`).click();
    await expect(page.locator(`#${p}-copy-status`)).toHaveText(en.widgetTools.linkCopied);
    return page.evaluate(() => navigator.clipboard.readText());
  };

  test.beforeEach(({ context }) => context.grantPermissions(['clipboard-read', 'clipboard-write']));

  test('a frozen setting opens the same for someone else, whatever their saved settings', async ({ page, browser, baseURL }) => {
    await page.goto('/frozen');
    await page.locator('#afk-unit-c').click();
    await page.locator('#afk-temp').fill('230');
    await page.locator('#afk-time').fill('24');
    await page.locator('#afk-food').selectOption('wings');
    await page.locator('#afk-pack-fan').click();
    const result = await page.locator('.result-panel').innerText();
    expect(page.url(), 'typing must not touch the address').toBe(`${baseURL}/frozen`);
    const link = await copied(page, 'afk');

    const other = await (await browser.newContext()).newPage();
    await other.addInitScript(() => localStorage.setItem('aft-kitchen', '{"unit":"F","style":"oven"}'));
    await other.goto(link);
    await expect(other.locator('#afk-pack-fan')).toHaveAttribute('aria-pressed', 'true');
    expect(await other.locator('.result-panel').innerText()).toBe(result);
    await other.context().close();
  });

  test('a reverse setting and a brand model travel in the link', async ({ page }) => {
    await page.goto('/air-fryer-to-oven');
    await page.locator('#afo-temp').fill('360');
    await page.locator('#afo-food').selectOption('fries');
    const reverse = await copied(page, 'afo');
    const wanted = await page.locator('.result-panel').innerText();
    await page.goto(reverse);
    await expect(page.locator('#afo-temp')).toHaveValue('360');
    expect(await page.locator('.result-panel').innerText()).toBe(wanted);

    await page.goto('/philips');
    const model = (await page.locator('#afk-model option').nth(1).getAttribute('value'))!;
    await page.locator('#afk-model').selectOption(model);
    await page.goto(await copied(page, 'afk'));
    await expect(page.locator('#afk-model')).toHaveValue(model);
  });

  test('with the clipboard blocked, the link goes in the address bar', async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
    await page.goto('/oven-to-air-fryer');
    await page.locator('#afk-copy').click();
    await expect(page.locator('#afk-copy-status')).toHaveText(en.widgetTools.linkManual);
    expect(new URL(page.url()).searchParams.get('temp')).toBe('400');
  });
});

test.describe('cook timer', () => {
  /** Opens a page, then stops its clock: from there time moves only with clock.fastForward, which jumps as a throttled tab does. */
  const openFrozenInTime = async (page: Page, path: string) => {
    await page.clock.install({ time: new Date('2026-01-01T08:00:00') });
    await page.goto(path);
    await page.clock.pauseAt(new Date('2026-01-01T09:00:00'));
  };

  test('arithmetic: cues, pause, extra time and finish come from the clock', () => {
    expect(planTimer(null, null)).toBeNull();
    // A shake replaces a check at the same minute, and nothing falls on the end itself.
    const plan = planTimer(12, 8, { kind: 'shake', at: [4, 8, 12] })!;
    expect(plan.cues).toEqual([{ minute: 4, kind: 'shake' }, { minute: 8, kind: 'shake' }]);

    let s = startTimer(plan, 0);
    expect(timerPhase(s, 0)).toEqual({ kind: 'next', cue: plan.cues[0] });
    expect(timerPhase(s, 4 * MINUTE).kind).toBe('cue');
    // A missed cue stays until it is marked done, or the next one falls due.
    expect(timerPhase(s, 7.9 * MINUTE)).toEqual({ kind: 'cue', cue: plan.cues[0] });
    expect(timerPhase(finishCue(s, 5 * MINUTE), 5 * MINUTE)).toEqual({ kind: 'next', cue: plan.cues[1] });
    expect(timerPhase(finishCue(s, 5 * MINUTE), 9.5 * MINUTE)).toEqual({ kind: 'cue', cue: plan.cues[1] });
    expect(timerPhase(finishCue(s, 9 * MINUTE), 9.5 * MINUTE)).toEqual({ kind: 'next', cue: null });

    s = pauseTimer(s, 5 * MINUTE);
    expect(timeLeft(s, 99 * MINUTE)).toBe(7 * MINUTE);
    s = resumeTimer(s, 100 * MINUTE);
    expect(timeLeft(s, 101 * MINUTE)).toBe(6 * MINUTE);
    s = extendTimer(s, MINUTE, 101 * MINUTE);
    expect(timeLeft(s, 101 * MINUTE)).toBe(7 * MINUTE);
    expect(timerPhase(s, 108 * MINUTE).kind).toBe('done');
    expect(timerPhase(extendTimer(s, MINUTE, 108 * MINUTE), 108 * MINUTE).kind).toBe('next');

    expect([formatLeft(0), formatLeft(1), formatLeft(20 * MINUTE), formatLeft(75 * MINUTE)]).toEqual(['0:00', '0:01', '20:00', '1:15:00']);
    expect(parseTimer(JSON.stringify(s), 110 * MINUTE)).toEqual(s);
    expect(parseTimer(JSON.stringify(s), 200 * MINUTE)).toBeNull();
    expect(parseTimer('{"totalMs":"x"}', 0)).toBeNull();
    expect(parseTimer('{"totalMs":1e99,"leftMs":1e99,"endsAt":null,"cues":[]}', 0)).toBeNull();
  });

  test('runs a frozen cook from start through the shakes to the end', async ({ page }) => {
    await openFrozenInTime(page, '/frozen');
    const title = await page.title();
    const r = computeAirFryerSettingFromFrozen({ ovenTemp: 425, unit: 'F', ovenMinutes: 20, food: 'fries', style: 'basket', pack: 'conventional' });
    const t = en.widgetTools.timer;
    const cue = page.locator('#afk-timer-cue');
    await page.locator('#afk-timer-start').click();
    await expect(page.locator('#afk-timer-start')).toBeHidden();
    await expect(page.locator('#afk-timer-left')).toHaveText(`${r.outMinutes}:00`);
    await expect(cue).toHaveText(t.nextShakeTemplate.replace('{n}', String(r.turnAtMinutes[0])));

    // Another recipe in the converter must not change the cook that is running.
    await page.locator('#afk-time').fill('60');
    await expect(page.locator('#afk-timer-left')).toHaveText(`${r.outMinutes}:00`);

    await page.clock.fastForward(r.turnAtMinutes[0] * MINUTE);
    await expect(cue).toHaveText(t.shake);
    expect(await page.title()).toContain(t.shake);
    await page.clock.fastForward((r.outMinutes! - r.turnAtMinutes[0]) * MINUTE);
    await expect(cue).toHaveText(t.done);
    await expect(page.locator('#afk-timer-pause')).toBeHidden();
    await page.locator('#afk-timer-stop').click();
    await expect(page.locator('#afk-timer')).toBeHidden();
    await expect(page.locator('#afk-timer-start')).toBeFocused();
    expect(await page.title()).toBe(title);
  });

  test('pause holds, and a running cook survives a reload and a move to another converter', async ({ page }) => {
    await openFrozenInTime(page, '/oven-to-air-fryer');
    await page.locator('#afk-timer-start').click();
    await page.clock.fastForward(MINUTE);
    await page.locator('#afk-timer-pause').click();
    await page.clock.fastForward(5 * MINUTE);
    await expect(page.locator('#afk-timer-left')).toHaveText('19:00');
    await page.locator('#afk-timer-add').click();
    await expect(page.locator('#afk-timer-left')).toHaveText('20:00');
    await page.reload();
    await expect(page.locator('#afk-timer-left')).toHaveText('20:00');
    await expect(page.locator('#afk-timer-pause')).toHaveText(en.widgetTools.timer.resume);
    await page.goto('/air-fryer/salmon');
    await expect(page.locator('#afk-timer-left')).toHaveText('20:00');
  });

  test('every food page times its own flip or shakes, and names what is cooking', async ({ page }) => {
    test.setTimeout(180_000);
    const t = en.widgetTools.timer;
    for (const p of (PRESETS as readonly FoodPreset[]).filter((x) => x.engine.kind !== 'reheat')) {
      const { flipAt, shakes } = presetTurns(p);
      const want = flipAt !== undefined ? [{ minute: flipAt, kind: 'flip' }] : Array.from({ length: shakes ?? 0 }, (_, i) => ({ minute: Math.max(1, Math.round((p.minutes * (i + 1)) / (shakes! + 1))), kind: 'shake' }));
      await page.goto(presetPath(p.slug));
      await page.locator('#afk-timer-start').click();
      const stored = await page.evaluate(() => JSON.parse(sessionStorage.getItem('aft-timer')!));
      expect(stored.cues.filter((c: { kind: string }) => c.kind !== 'check'), p.slug).toEqual(want);
      await expect(page.locator('#afk-timer-heading')).toContainText(`${t.heading}: `);
      await expect(page.locator('#afk-timer-heading')).toContainText(`${p.tempF}°F`);
      await page.locator('#afk-timer-stop').click();
    }
  });

  test('a plain converter times the turn its own tip asks for', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    for (const [food, plan] of Object.entries(FOOD_TURNS)) {
      await page.locator('#afk-food').selectOption(food);
      const minutes = Number(await page.locator('#afk-out-time').innerText());
      await page.locator('#afk-timer-start').click();
      const stored = await page.evaluate(() => JSON.parse(sessionStorage.getItem('aft-timer')!));
      expect(stored.cues.filter((c: { kind: string }) => c.kind !== 'check'), food).toEqual(turnMinutes(plan!, minutes).map((minute) => ({ minute, kind: plan!.turn })));
      await page.locator('#afk-timer-stop').click();
    }
  });

  test('a missed cue waits for Done, and a second Enter on Start does not pause', async ({ page }) => {
    await openFrozenInTime(page, '/air-fryer/chicken-wings');
    const t = en.widgetTools.timer;
    await page.locator('#afk-timer-start').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await expect(page.locator('#afk-timer-pause')).toHaveText(t.pause);
    await expect(page.locator('#afk-timer-cue')).toHaveText(t.nextFlipTemplate.replace('{n}', '11'));
    await expect(page.locator('#afk-timer-ack')).toBeHidden();
    await page.clock.fastForward(14 * MINUTE);
    await expect(page.locator('#afk-timer-cue')).toHaveText(t.flip);
    await page.locator('#afk-timer-ack').click();
    await expect(page.locator('#afk-timer-cue')).toHaveText(t.nextCheckTemplate.replace('{n}', '15'));
    await expect(page.locator('#afk-timer-pause')).toBeFocused();
    await page.clock.fastForward(8 * MINUTE);
    await expect(page.locator('#afk-timer-cue')).toHaveText(t.done);
    await expect(page.locator('#afk-timer-stop')).toBeFocused();
  });

  test('the alarm follows the real clock after the browser suspends sound, and a scroll does not use up the unlock', async ({ page }) => {
    // Records when each beep is booked, and holds audio back until resume() is allowed.
    await page.addInitScript(() => {
      const w = window as any;
      w.audio = { allowed: false, now: 0, beeps: [] as number[], made: [] as any[] };
      const node = () => ({ gain: { setValueAtTime() {}, linearRampToValueAtTime() {} }, frequency: {}, connect: (x: unknown) => x, disconnect() { w.audio.beeps = []; }, start(at: number) { w.audio.beeps.push(at); }, stop() {} });
      w.AudioContext = class extends EventTarget {
        state = 'suspended';
        destination = {};
        constructor() { super(); w.audio.made.push(this); }
        get currentTime() { return w.audio.now; }
        createGain() { return node(); }
        createOscillator() { return node(); }
        turn(state: string) { this.state = state; this.dispatchEvent(new Event('statechange')); }
        async resume() { if (w.audio.allowed && this.state !== 'running') this.turn('running'); }
      };
    });
    const t = en.widgetTools.timer;
    const beeps = () => page.evaluate(() => (window as any).audio.beeps as number[]);
    await openFrozenInTime(page, '/oven-to-air-fryer');
    await page.locator('#afk-timer-start').click(); // 20 min
    await expect(page.locator('#afk-timer-note')).toHaveText(t.soundOff);
    expect(await beeps()).toEqual([]);

    // A scroll fires pointerdown and pointercancel; the tap after it must still switch the sound on.
    await page.evaluate(() => { document.dispatchEvent(new Event('pointerdown')); (window as any).audio.allowed = true; });
    expect(await beeps()).toEqual([]);
    await page.locator('.tool-header h1').click();
    await expect(page.locator('#afk-timer-note')).toHaveText(t.keepOpen);
    const end = async () => (await beeps()).filter((_, i, all) => i >= all.length - 120)[0];
    expect(await end()).toBeCloseTo(20 * 60, 0);

    // Suspended for 5 minutes: the audio clock stands still, the cook does not.
    await page.evaluate(() => { const a = (window as any).audio; a.allowed = false; a.made[0].turn('suspended'); });
    await page.clock.fastForward(5 * MINUTE);
    await page.evaluate(() => void ((window as any).audio.allowed = true));
    await page.locator('.tool-header h1').click();
    expect(await end()).toBeCloseTo(15 * 60, 0);

    // Ended while suspended: it rings as soon as sound is back.
    await page.evaluate(() => { const a = (window as any).audio; a.allowed = false; a.made[0].turn('suspended'); });
    await page.clock.fastForward(30 * MINUTE);
    await page.evaluate(() => void ((window as any).audio.allowed = true));
    await page.locator('.tool-header h1').click();
    expect((await beeps())[0]).toBeCloseTo(0, 0);
    await page.locator('#afk-timer-stop').click();
    expect(await beeps()).toEqual([]);
  });

  test('the countdown in the tab title never reaches Analytics as the page title', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    const title = await page.title();
    await page.locator('#afk-timer-start').click();
    await page.reload();
    await expect(page).toHaveTitle(/^\d+:\d\d · /);
    const config = await page.evaluate(() => (window as any).dataLayer.map((a: any) => Array.from(a)).find((a: any) => a[0] === 'config'));
    expect(config[2].page_title).toBe(title);
  });

  test('is not offered without a usable result', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    await expect(page.locator('#afk-timer-start')).toHaveText('Start 20 min timer');
    await page.locator('#afk-time').fill('');
    await expect(page.locator('#afk-timer-start')).toBeHidden();
    await page.locator('#afk-time').fill('25');
    await page.locator('#afk-temp').fill('');
    await expect(page.locator('#afk-timer-start')).toBeHidden();
  });
});

test.describe('page chrome', () => {
  for (const width of [375, 430]) {
    test(`${width}px: every link outside running text, and every control, is 44px to tap; no sideways scroll`, async ({ page }) => {
      await page.setViewportSize({ width, height: 850 });
      for (const path of ['/', '/air-fryer/salmon', '/de/frozen', '/air-fryer-to-oven', '/400-to-air-fryer']) {
        await page.goto(path);
        // Measure the running timer too; once started it follows from page to page.
        const start = page.locator('#afk-timer-start');
        if (await start.isVisible()) await start.click();
        const small = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('nav a, nav button, header a, header button, footer .footer-links a, .widget-card a, .widget-card button, .widget-card input, .widget-card select')]
            .filter((e) => e.checkVisibility() && Math.round(e.getBoundingClientRect().height) < 44)
            .map((e) => `${e.className || e.tagName} "${e.textContent!.trim().slice(0, 30)}" ${e.getBoundingClientRect().height}`),
        );
        expect(small, path).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
      }
    });
  }

  test('the back link and the page tag sit on separate lines', async ({ page }) => {
    for (const path of ['/air-fryer/salmon', '/chart', '/400-to-air-fryer', '/200c-to-air-fryer']) {
      await page.goto(path);
      const link = (await page.locator('main header .back-link').boundingBox())!;
      const tag = (await page.locator('main header .page-tag').boundingBox())!;
      expect(tag.y, path).toBeGreaterThanOrEqual(link.y + link.height);
    }
  });

  test('both fonts are preloaded from this site, and the preloaded files are the ones the page uses', async ({ page }) => {
    await page.goto('/oven-to-air-fryer');
    await page.evaluate(() => document.fonts.ready);
    const fonts = await page.evaluate(() => ({
      preloads: [...document.querySelectorAll<HTMLLinkElement>('link[rel="preload"][as="font"]')].map((l) => l.href),
      loaded: performance.getEntriesByType('resource').map((r) => r.name).filter((n) => /\.woff2/.test(n)),
    }));
    expect(fonts.preloads).toHaveLength(2);
    expect(new Set(fonts.loaded.map((u) => u.split('?')[0]))).toEqual(new Set(fonts.preloads.map((u) => u.split('?')[0])));
  });
});
