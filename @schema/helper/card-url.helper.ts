import { ft, string } from '@schema/zod';

const reservedWords = new Set([
  'account',
  'card',
  'feed',
  'meetings',
  'mentoring',
  'search',
  'wallet',
]);

export const ZCardUrlHelper = string
  .min(4, ft('networking.cards_url.min_4_char'))
  .superRefine((value, ctx) => {
    const normalized = value.toLowerCase();

    // Reserved words
    if (reservedWords.has(normalized)) {
      ctx.addIssue({
        code: 'custom',
        message: ft('networking.cards_url.reserved'),
      });
    }

    // Only alphabet, digit and -
    if (!/^[a-zA-Z0-9-]+$/.test(value)) {
      ctx.addIssue({
        code: 'custom',
        message: ft('networking.cards_url.invalid_char'),
      });
    }

    // At least one alphabet
    if (!/[a-zA-Z]/.test(value)) {
      ctx.addIssue({
        code: 'custom',
        message: ft('networking.cards_url.must_contain_alphabet'),
      });
    }

    // Cannot start or end with -
    if (value.startsWith('-') || value.endsWith('-')) {
      ctx.addIssue({
        code: 'custom',
        message: ft('networking.cards_url.hyphen_position'),
      });
    }

    // No consecutive -
    if (value.includes('--')) {
      ctx.addIssue({
        code: 'custom',
        message: ft('networking.cards_url.consecutive_hyphen'),
      });
    }
  });
