// Interfaces
export enum UserRole {
  FATHER = 'FATHER',
  MOTHER = 'MOTHER',
  CHILDREN = 'CHILDREN',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
  MEMBER = 'MEMBER',
}

enum InvitationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

export interface IFamilyMember {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  familyId: string; // UUID, references family.id
  userId?: string; // UUID, references user.id
  role: UserRole;
  invitationStatus?: InvitationStatus;
  invitationEmail?: string; // Email used for invitation
  invitationExpiry: Date; // Invitation expiry date
  family: IFamily | null;
}

export interface IFamilyHead {
  id: string;
  name: string;
  image: string | null;
}

export interface IFamily {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  familyHeadId: string; // UUID, references user.id
  familyName: string;
  familyVision?: string;
  familyMission?: string;
  familyImage?: string;
  importantNumbers?: Array<{ title: string; value: number; copiable: boolean }>;
  homeAddress?: string;
  postalCode?: string;
  head: IFamilyHead;
  familyMembers: IFamilyMember[];
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  password: string | null;
  activeFamilyId: string | null;
  family: IFamily | null;
  familyMembers: IFamilyMember[];
  createdAt: Date;
  updatedAt: Date;
}

export type AuthResponse = {
  jwt: string;
  user: IUser;
};

export type ApiError = {
  message: string;
  success: boolean;
  code: number;
  details?: {
    field: string;
    error: string;
  }[];
  meta: {
    timestamp: string;
    documentationUrl: string;
    lang: string;
  };
};
