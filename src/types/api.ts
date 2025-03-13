export type BaseEntity = {
  id: string;
  created_at: number;
};

export type Entity<T> = {
  [K in keyof T]: T[K];
} & BaseEntity;

export type User = Entity<{
  full_name: string;
  email: string;
  role: "ADMIN" | "USER";
}>;

export type AuthResponse = {
  jwt: string;
  user: User;
};
