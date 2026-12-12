import { describe, expect, test } from 'vitest';

import { parseDateString } from './dateMath';

describe('Date search parsing', () => {
  test.each(['1.0', '15.00.2024', '10/13', '0.1', '31.04', '29.02.2023'])(
    'Rejects invalid calendar date %s',
    (query) => {
      expect(parseDateString(query)).toBeUndefined();
    },
  );

  test.each(['05.12.0000', '5/12/00'])('Rejects invalid explicit year %s', (query) => {
    expect(parseDateString(query)).toBeUndefined();
  });

  test.each([
    ['1.12', '12-01'],
    ['29.02.2024', '2024-02-29'],
    ['5/12/2026', '2026-12-05'],
    ['1 December', '12-01'],
  ])('Preserves valid search date %s', (query, expected) => {
    expect(parseDateString(query)).toBe(expected);
  });
});
