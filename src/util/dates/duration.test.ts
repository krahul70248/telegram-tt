import { describe, expect, it } from 'vitest';

import type { LangFn } from '../localization/types';

import { formatCountdown } from './duration';
import { DAY, HOUR, MINUTE } from './units';

const lang = ((key: string) => key) as LangFn;

describe('formatCountdown', () => {
  it('shows the remaining time on the clock below one day', () => {
    expect(formatCountdown(lang, 1)).toBe('0:01');
    expect(formatCountdown(lang, 5 * MINUTE)).toBe('5:00');
    expect(formatCountdown(lang, HOUR)).toBe('01:00:00');
    expect(formatCountdown(lang, DAY - 1)).toBe('23:59:59');
  });

  it('switches to localized days at exactly one day', () => {
    expect(formatCountdown(lang, DAY)).toBe('Days');
    expect(formatCountdown(lang, DAY + 1)).toBe('Days');
  });

  it('preserves zero and expired countdowns', () => {
    expect(formatCountdown(lang, 0)).toBe('0:00');
    expect(formatCountdown(lang, -1)).toBe(0);
  });
});
