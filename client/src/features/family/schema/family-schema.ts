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
  intersect,
} from 'valibot';

import i18n from '@/i18n';

export const generateBaseFamilyInputSchema = () =>
  object({
    familyName: pipe(
      string(),
      minLength(
        1,
        i18n.t('error.required', { field: i18n.t('family.name-form') }),
      ),
    ),
    homeAddress: string(),
    postalCode: union([
      pipe(
        string(),
        length(
          5,
          i18n.t('error.length', {
            field: i18n.t('family.postal-code'),
            arg1: 5,
          }),
        ),
        regex(
          /^\d+$/,
          i18n.t('error.regex', {
            field: i18n.t('family.postal-code'),
            arg1: `. ${i18n.t('family.validation.postal-code')}`,
          }),
        ),
      ),
      literal(''),
    ]),
    familyImage: string(),
  });

export const generateInitialFamilyInputSchema = () =>
  intersect([
    generateBaseFamilyInputSchema(),
    object({
      familyHeadName: pipe(
        string(),
        minLength(
          1,
          i18n.t('error.required', {
            field: i18n.t('family.family-head-name'),
          }),
        ),
      ),
    }),
  ]);

export const generateFamilyInputSchema = () =>
  intersect([
    generateBaseFamilyInputSchema(),
    object({
      familyVision: string(),
      familyMission: string(),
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
                arg1: `. ${i18n.t('general.validation.special-character')}`,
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
    }),
  ]);

export type InitialFamilyInputData = InferOutput<
  ReturnType<typeof generateInitialFamilyInputSchema>
>;
export type FamilyInputData = InferOutput<
  ReturnType<typeof generateFamilyInputSchema>
>;
