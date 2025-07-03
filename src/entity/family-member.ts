import type { familyMember } from "@/lib/db/schema";

export enum MemberRole {
  FATHER = "FATHER",
  MOTHER = "MOTHER",
  CHILDREN = "CHILDREN",
}

export enum InvitationStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
  EXPIRED = "EXPIRED",
}

export enum MemberStatus {
  NONE = "NONE",
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  BLOCKED = "BLOCKED",
}

type FamilyMember = typeof familyMember.$inferSelect;

export type { FamilyMember };
