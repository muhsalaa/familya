// Interfaces
interface IUser {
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
