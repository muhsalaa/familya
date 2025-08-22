// Interfaces
export enum UserRole {
  FATHER = 'FATHER',
  MOTHER = 'MOTHER',
  CHILDREN = 'CHILDREN',
}

export enum InvitationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
}

export enum RoleConfig {
  FAMILY = 'FAMILY',
  GENERAL = 'GENERAL',
}

export enum MemberStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  BLOCKED = 'BLOCKED',
  NONE = 'NONE',
}

export interface IFamilyMember {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  familyId: string; // UUID, references family.id
  userId?: string; // UUID, references user.id
  image?: string;
  name: string;
  dateOfBirth?: Date | string;
  role: UserRole;
  memberStatus: MemberStatus;
  reinviteCount: number;
  user?: IUser;
  invitationStatus?: InvitationStatus;
  invitationEmail?: string; // Email used for invitation
  invitationExpiry: Date | string; // Invitation expiry date, string because safe as iso
  family: IFamily;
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
  roleConfig: RoleConfig;
  importantNumbers?: Array<{ title: string; value: string }>;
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
  headOfFamilyId: string | null;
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
  messageCode: string;
  success: boolean;
  code: number;
  errorArgs?: Record<string, string>;
  details?: {
    requirement: string | number;
    field: string;
    type: string;
    kind: string;
    message: string;
    expected: string;
    received: string;
  }[];
  meta: {
    timestamp: string;
    documentationUrl: string;
    lang: string;
  };
};

export type ApiResponse<T> = {
  message?: string;
  success: boolean;
  code: number;
  data: T;
  meta: {
    timestamp: string;
    documentationUrl: string;
    pagination?: {
      totalItems: number;
      totalPages: number;
      currentPage: number;
      pageSize: number;
    };
  };
};
