// Interfaces
enum UserRole {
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

interface IFamilyMember {
  id?: string; // UUID
  familyId: string; // UUID, references family.id
  userId?: string; // UUID, references user.id
  role: UserRole;
  invitationStatus?: InvitationStatus;
  invitationEmail?: string; // Email used for invitation
  invitationExpiry: Date; // Invitation expiry date
  createdAt?: Date;
  updatedAt?: Date;
  family: IFamily | null;
}

interface IFamily {
  id?: string; // UUID
  familyHeadId: string; // UUID, references user.id
  familyName: string;
  familyVision?: string;
  familyMission?: string;
  familyImage?: string;
  homeAddress?: string;
  familyMembers: IFamilyMember[];
  createdAt?: Date;
  updatedAt?: Date;
}

interface IUser {
  id: string; // UUID
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  password: string | null;
  activeFamilyId: string | null;
  family: IFamily | null;
  familyMembers: IFamilyMember[];
  createdAt?: Date;
  updatedAt?: Date;
}

export type BaseEntity = {
  id: string;
  created_at: number;
};

export type Entity<T> = {
  [K in keyof T]: T[K];
} & BaseEntity;

export type User = Entity<IUser>;

export type AuthResponse = {
  jwt: string;
  user: User;
};
