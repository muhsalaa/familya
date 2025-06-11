import { cors } from "hono/cors";
import { devAndProd } from "../utils/dev-and-prod";

export const corsMiddleware = cors({
  origin: devAndProd(
    [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:4173",
      "http://localhost:4000",
    ],
    ["https://app.familya.id"]
  ),
  allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
  allowHeaders: ["Content-Type", "Authorization"],
  maxAge: 600,
});
