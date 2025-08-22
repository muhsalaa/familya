import {
  object,
  pipe,
  string,
  regex,
  minLength,
  InferOutput,
  intersect,
  enum_,
  date,
  maxLength,
} from 'valibot';

import i18n from '@/i18n';
import { UserRole } from '@/types/api';

export const generateBaseFamilyMemberInputSchema = () =>
  object({
    name: pipe(
      string(),
      minLength(1, i18n.t('error.required', { field: i18n.t('fields.name') })),
    ),
    dateOfBirth: date(
      i18n.t('error.required', { field: i18n.t('fields.dateOfBirth') }),
    ),
    phoneNumber: pipe(
      string(),
      minLength(
        9,
        i18n.t('error.minLength', {
          field: i18n.t('fields.phoneNumber'),
          arg1: 9,
        }),
      ),
      maxLength(
        15,
        i18n.t('error.maxLength', {
          field: i18n.t('fields.phoneNumber'),
          arg1: 15,
        }),
      ),
      regex(
        /^628\d{6,12}$/,
        i18n.t('error.regex', {
          field: i18n.t('fields.phoneNumber'),
          arg1: `. ${i18n.t('family.validation.phone-number')}`,
        }),
      ),
    ),
    image: string(),
  });

export const generateFamilyMemberInputSchema = () =>
  intersect([
    generateBaseFamilyMemberInputSchema(),
    object({
      // dont forget to validate email provider in BE
      email: pipe(
        string(),
        minLength(
          1,
          i18n.t('error.required', {
            field: i18n.t('fields.email'),
          }),
        ),
      ),
      role: enum_(UserRole),
    }),
  ]);

export const FamilyMemberUpdateInputSchema = () =>
  generateBaseFamilyMemberInputSchema();

export type FamilyMemberInputData = InferOutput<
  ReturnType<typeof generateFamilyMemberInputSchema>
>;
export type FamilyMemberUpdateInputData = InferOutput<
  ReturnType<typeof FamilyMemberUpdateInputSchema>
>;
