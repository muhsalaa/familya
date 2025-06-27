import { string, object, email, pipe, InferOutput } from 'valibot';

import i18n from '@/i18n';

export const authInputSchema = object({
  email: pipe(string(), email(i18n.t('error.email'))),
});

export type AuthInput = InferOutput<typeof authInputSchema>;
