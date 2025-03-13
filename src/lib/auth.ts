import { configureAuth } from "react-query-auth";
import { z } from "zod";

import { AuthResponse, User } from "@/types/api";

import { api } from "./api-client";

export const loginInputSchema = z.object({
  email: z.string().min(1, "Required").email("Invalid email"),
});
export const registerInputSchema = z.object({
  email: z.string().min(1, "Required").email("Invalid email"),
  full_name: z.string().min(1, "Required"),
});

export type LoginInput = z.infer<typeof loginInputSchema>;
export type RegisterInput = z.infer<typeof registerInputSchema>;

const loginWithMagicLink = (data: LoginInput): Promise<AuthResponse> => {
  return api.post("/auth/login", data);
};
const registerWithEmail = (data: RegisterInput): Promise<AuthResponse> => {
  return api.post("/auth/register", data);
};
const getUser = async (): Promise<User> => {
  const response = await api.get("/auth/me");

  return response?.data || null;
};
const logout = (): Promise<void> => {
  return api.post("/auth/logout");
};

const authConfig = {
  userFn: getUser,
  loginFn: async (data: LoginInput) => {
    const response = await loginWithMagicLink(data);
    return response.user;
  },
  registerFn: async (data: RegisterInput) => {
    const response = await registerWithEmail(data);
    return response.user;
  },
  logoutFn: logout,
};

export const { useUser, useLogin, useLogout, useRegister, AuthLoader } =
  configureAuth(authConfig);
