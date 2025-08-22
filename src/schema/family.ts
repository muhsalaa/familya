import {
  array,
  email,
  enum_,
  type InferOutput,
  isoTimestamp,
  length,
  literal,
  maxLength,
  minLength,
  object,
  pipe,
  regex,
  string,
  union,
  url,
} from "valibot";
import { MemberRole } from "@/entity/family-member";
import { APP_CONSTANTS } from "@/configs/constants";

export const FamilyMemberInputSchema = object({
  name: pipe(string(), minLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MIN_LENGTH), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MAX_LENGTH)),
  email: pipe(string(), email()),
  role: enum_(MemberRole),
  phoneNumber: pipe(
    string(),
    minLength(APP_CONSTANTS.VALIDATION_LIMITS.PHONE_MIN_LENGTH),
    maxLength(APP_CONSTANTS.VALIDATION_LIMITS.PHONE_MAX_LENGTH),
    regex(APP_CONSTANTS.PHONE_REGEX)
  ),
  image: union([pipe(string(), url(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.URL_MAX_LENGTH)), literal("")]),
  dateOfBirth: pipe(string(), isoTimestamp()),
});

export const FamilyInputSchema = object({
  familyName: pipe(string(), minLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MIN_LENGTH), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MAX_LENGTH)),
  familyVision: pipe(string(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.VISION_MAX_LENGTH)),
  familyMission: pipe(string(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.MISSION_MAX_LENGTH)),
  homeAddress: pipe(string(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.ADDRESS_MAX_LENGTH)),
  postalCode: union([pipe(string(), length(APP_CONSTANTS.VALIDATION_LIMITS.POSTAL_CODE_LENGTH), regex(APP_CONSTANTS.POSTAL_CODE_REGEX)), literal("")]),
  familyImage: pipe(string(), url(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.URL_MAX_LENGTH)),
  importantNumbers: pipe(
    array(
      object({
        title: pipe(string(), minLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MIN_LENGTH), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.IMPORTANT_NUMBER_TITLE_MAX_LENGTH)),
        value: pipe(
          string(),
          regex(/^[^<>&'"]*$/),
          minLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MIN_LENGTH),
          maxLength(APP_CONSTANTS.VALIDATION_LIMITS.IMPORTANT_NUMBER_DESC_MAX_LENGTH)
        ),
      })
    ),
    maxLength(APP_CONSTANTS.VALIDATION_LIMITS.IMPORTANT_NUMBERS_MAX_COUNT)
  ),
});

export const InitialFamilyInputSchema = object({
  familyHeadName: pipe(string(), minLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MIN_LENGTH), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MAX_LENGTH)),
  familyName: pipe(string(), minLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MIN_LENGTH), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.NAME_MAX_LENGTH)),
  homeAddress: pipe(string(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.ADDRESS_MAX_LENGTH)),
  postalCode: union([pipe(string(), length(APP_CONSTANTS.VALIDATION_LIMITS.POSTAL_CODE_LENGTH), regex(APP_CONSTANTS.POSTAL_CODE_REGEX)), literal("")]),
  familyImage: pipe(string(), url(), maxLength(APP_CONSTANTS.VALIDATION_LIMITS.URL_MAX_LENGTH)),
});

export type FamilyMemberInputData = InferOutput<typeof FamilyMemberInputSchema>;
export type FamilyInputData = InferOutput<typeof FamilyInputSchema>;
export type InitialFamilyInputData = InferOutput<
  typeof InitialFamilyInputSchema
>;
