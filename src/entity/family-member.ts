interface FamilyMember {
  id?: string; // UUID
  familyId: string; // UUID, references family.id
  userId?: string; // UUID, references user.id
  role: "FATHER" | "MOTHER" | "CHILDREN";
  invitationStatus?: "PENDING" | "ACCEPTED" | "REJECTED";
  invitationEmail?: string; // Email used for invitation
  invitationExpiry: Date; // Invitation expiry date
  createdAt?: Date;
  updatedAt?: Date;
}

export type { FamilyMember };
