import {
  object,
  pipe,
  string,
  length,
  regex,
  union,
  literal,
  array,
  minLength,
  InferOutput,
} from 'valibot';

import i18n from '@/i18n';

export const generateFamilyInputSchema = () =>
  object({
    familyName: pipe(
      string(),
      minLength(
        1,
        i18n.t('error.required', { field: i18n.t('family.name-form') }),
      ),
    ),
    familyVision: string(),
    familyMission: string(),
    homeAddress: string(),
    postalCode: union([
      pipe(
        string(),
        length(
          5,
          i18n.t('error.minLength', {
            field: i18n.t('family.postal-code'),
            length: 5,
          }),
        ),
        regex(
          /^\d+$/,
          i18n.t('error.regex', {
            field: i18n.t('family.postal-code'),
            additional: `. ${i18n.t('family.validation.postal-code')}`,
          }),
        ),
      ),
      literal(''),
    ]),
    familyImage: string(),
    importantNumbers: array(
      object({
        title: pipe(
          string(),
          minLength(
            1,
            i18n.t('error.required', { field: i18n.t('general.name') }),
          ),
        ),
        value: pipe(
          string(),
          regex(
            /^[^<>&'"]*$/,
            i18n.t('error.regex', {
              field: i18n.t('family.important-numbers'),
              additional: `. ${i18n.t('general.validation.special-character')}`,
            }),
          ),
          minLength(
            1,
            i18n.t('error.required', {
              field: i18n.t('family.important-numbers'),
            }),
          ),
        ),
      }),
    ),
  });

export type FamilyInputData = InferOutput<
  ReturnType<typeof generateFamilyInputSchema>
>;
