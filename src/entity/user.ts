interface User {
  id: string; // UUID
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  password: string | null;
  activeFamilyId: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type { User };
