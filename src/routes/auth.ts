import { Hono } from "hono";
import { authService } from "../services/auth";

const authRoutes = new Hono();

authRoutes.on(["POST", "GET"], "/**", authService);

export { authRoutes };
