interface FamilyMember {
  id?: string; // UUID
  familyId: string; // UUID, references family.id
  userId?: string; // UUID, references user.id
  image?: string;
  dateOfBirth?: Date;
  name?: string;
  role: "FATHER" | "MOTHER" | "CHILDREN" | "ADMIN" | "SUPER_ADMIN" | "MEMBER";
  invitationStatus?: "PENDING" | "ACCEPTED" | "REJECTED";
  invitationEmail?: string; // Email used for invitation
  invitationExpiry: Date; // Invitation expiry date
  createdAt?: Date;
  updatedAt?: Date;
}

export type { FamilyMember };
