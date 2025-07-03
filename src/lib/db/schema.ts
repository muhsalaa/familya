import { relations, sql } from "drizzle-orm";
import {
  type AnyPgColumn,
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: uuid("id").primaryKey().defaultRandom(),
  // 2025-06-24 --> not used anymore. name is on familyMembers
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull(),
  activeFamilyId: uuid("active_family_id").references(
    (): AnyPgColumn => family.id,
    { onDelete: "cascade" }
  ),
  headOfFamilyId: uuid("head_of_family_id").references(
    (): AnyPgColumn => family.id,
    { onDelete: "cascade" }
  ),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const session = pgTable("session", {
  id: uuid("id").primaryKey().defaultRandom(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: uuid("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

// using magic link this no longer useful
export const account = pgTable("account", {
  id: uuid("id").primaryKey().defaultRandom(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: uuid("id").primaryKey().defaultRandom(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

export const familySubscriptionEnum = pgEnum("family_subscription", [
  "FREE",
  "PRO",
]);

export const roleConfigEnum = pgEnum("role_config", ["GENERAL", "FAMILY"]);

/**
 * Main family table storing family-specific information
 */
export const family = pgTable("family", {
  id: uuid("id").primaryKey().defaultRandom(),
  familyHeadId: uuid("family_head_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  familyName: text("family_name").notNull(),
  familyVision: text("family_vision"),
  familyMission: text("family_mission"),
  familyImage: text("family_image"),
  roleConfig: roleConfigEnum("role_config").notNull().default("FAMILY"),
  homeAddress: text("home_address"),
  postalCode: text("postal_code"),
  importantNumbers: jsonb("important_numbers")
    .$type<Array<{ title: string; value: string }>>()
    .default([]),
  subscription: familySubscriptionEnum("subscription")
    .notNull()
    .default("FREE"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/**
 * Family role enum defines the possible roles a user can have within a family:
 * - FATHER: Primary family administrator (family creator)
 * - MOTHER: Secondary administrators with elevated permissions
 * - CHILDREN: Regular family members
 */
export const familyRoleEnum = pgEnum("family_role", [
  "FATHER",
  "MOTHER",
  "CHILDREN",
  // unused
  "ADMIN",
  "SUPER_ADMIN",
  "MEMBER",
]);

// not used
export const invitationStatusEnum = pgEnum("invitation_status", [
  "PENDING",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
]);

export const memberStatusEnum = pgEnum("member_status", [
  "NONE", // not yet created
  "ACTIVE", // can do all
  "INACTIVE", // read only, restricted access
  "BLOCKED", // can't do any actions
]);

/**
 * FamilyMember table handles the many-to-many relationship between users and families.
 * This separate table design enables:
 * 1. Users to be members of multiple families (e.g., child of divorced parents)
 * 2. Different roles in different families (e.g., FATHER in own family, CHILDREN in parents' family)
 * 3. Future extensibility for family-specific member attributes
 */
export const familyMember = pgTable("family_member", {
  id: uuid("id").primaryKey().defaultRandom(),
  familyId: uuid("family_id")
    .notNull()
    .references(() => family.id, { onDelete: "cascade" }),
  // id is nullable to support invitation to non-registered users
  userId: uuid("user_id").references(() => user.id, { onDelete: "cascade" }),
  role: familyRoleEnum("role").notNull().default("FATHER"),
  // to invite user to a family
  invitationStatus: invitationStatusEnum("invitation_status")
    .notNull()
    .default("PENDING"),
  // Store email used for invitation
  invitationEmail: text("invitation_email"),
  reinviteCount: integer("invite_count").notNull().default(0),
  image: text("image"),
  dateOfBirth: timestamp("date_of_birth"),
  name: text("name"),
  memberStatus: memberStatusEnum("member_status").notNull().default("ACTIVE"),
  phoneNumber: text("phone_number"),
  invitationExpiry: timestamp("invitation_expiry")
    .default(sql`now() + interval '2 days'`)
    .notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// RELATIONS
export const familyMemberRelations = relations(familyMember, ({ one }) => ({
  family: one(family, {
    fields: [familyMember.familyId],
    references: [family.id],
  }),
  user: one(user, {
    fields: [familyMember.userId],
    references: [user.id],
  }),
}));

export const familyRelations = relations(family, ({ many, one }) => ({
  familyMembers: many(familyMember),
  head: one(user, {
    fields: [family.familyHeadId],
    references: [user.id],
  }),
}));

export const userRelations = relations(user, ({ one, many }) => ({
  family: one(family, {
    fields: [user.activeFamilyId],
    references: [family.id],
  }),
  familyMembers: many(familyMember),
}));
