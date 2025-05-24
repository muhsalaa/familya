interface Family {
  id?: string; // UUID
  familyHeadId: string; // UUID, references user.id
  familyName: string;
  familyVision?: string;
  familyMission?: string;
  homeAddress?: string;
  familyImage?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type { Family };
