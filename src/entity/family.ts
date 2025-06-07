interface Family {
  id?: string; // UUID
  familyHeadId: string; // UUID, references user.id
  familyName: string;
  familyVision?: string;
  familyMission?: string;
  homeAddress?: string;
  postalCode?: string;
  familyImage?: string;
  importantNumbers?: Array<{ title: string; value: number; copiable: boolean }>;
  createdAt?: Date;
  updatedAt?: Date;
}

export type { Family };
