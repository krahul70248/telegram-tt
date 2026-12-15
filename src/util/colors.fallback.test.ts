import { afterEach, expect, it, vi } from 'vitest';

import { getAverageColor } from './colors';

vi.mock('./files', () => ({
  preloadImage: async () => ({ naturalWidth: 1, naturalHeight: 1 }),
}));

afterEach(() => vi.unstubAllGlobals());

it('tries sRGB when the canvas rejects display-p3', async () => {
  const drawImage = vi.fn();
  const getContext = vi.fn((_type, options) => {
    if (options.colorSpace === 'display-p3') throw new TypeError('Unsupported color space');
    return {
      drawImage,
      getImageData: () => ({ data: new Uint8ClampedArray([255, 0, 0, 255]), colorSpace: 'srgb' }),
    };
  });
  vi.stubGlobal('document', { createElement: () => ({ getContext }) });

  const color = await getAverageColor('sample');
  expect(color.coords).toEqual([1, 0, 0]);
  expect(drawImage).toHaveBeenCalledOnce();
});

it('samples a single pixel even without a color space fallback', async () => {
  vi.stubGlobal('document', { createElement: () => ({
    getContext: () => ({
      drawImage: vi.fn(),
      getImageData: () => ({ data: new Uint8ClampedArray([0, 255, 0, 255]), colorSpace: 'srgb' }),
    }),
  }) });
  expect((await getAverageColor('sample')).coords).toEqual([0, 1, 0]);
});
