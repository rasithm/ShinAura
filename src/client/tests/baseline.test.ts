import { expect, test } from 'vitest';
import { existsSync } from 'node:fs';
test('local brand assets are available', () => {
  for (const name of ['shinaura-monogram', 'shinaura-wordmark']) expect(existsSync('public/images/demo/brand/' + name + '.webp')).toBe(true);
});
