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

export const FamilyMemberInputSchema = object({
  name: pipe(string(), minLength(1), maxLength(120)),
  email: pipe(string(), email()),
  role: enum_(MemberRole),
  phoneNumber: pipe(
    string(),
    minLength(9),
    maxLength(15),
    regex(/^628\d{6,12}$/)
  ),
  image: union([pipe(string(), url(), maxLength(2500)), literal("")]),
  dateOfBirth: pipe(string(), isoTimestamp()),
});

export const FamilyInputSchema = object({
  familyName: pipe(string(), minLength(1), maxLength(120)),
  familyVision: pipe(string(), maxLength(500)),
  familyMission: pipe(string(), maxLength(20000)),
  homeAddress: pipe(string(), maxLength(500)),
  postalCode: union([pipe(string(), length(5), regex(/^\d+$/)), literal("")]),
  familyImage: pipe(string(), url(), maxLength(2500)),
  importantNumbers: pipe(
    array(
      object({
        title: pipe(string(), minLength(1), maxLength(120)),
        value: pipe(
          string(),
          regex(/^[^<>&'"]*$/),
          minLength(1),
          maxLength(200)
        ),
      })
    ),
    maxLength(12)
  ),
});

export const InitialFamilyInputSchema = object({
  familyHeadName: pipe(string(), minLength(1), maxLength(120)),
  familyName: pipe(string(), minLength(1), maxLength(120)),
  homeAddress: pipe(string(), maxLength(500)),
  postalCode: union([pipe(string(), length(5), regex(/^\d+$/)), literal("")]),
  familyImage: pipe(string(), url(), maxLength(1000)),
});

export type FamilyMemberInputData = InferOutput<typeof FamilyMemberInputSchema>;
export type FamilyInputData = InferOutput<typeof FamilyInputSchema>;
export type InitialFamilyInputData = InferOutput<
  typeof InitialFamilyInputSchema
>;
