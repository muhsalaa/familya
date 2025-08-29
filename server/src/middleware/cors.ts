import { cors } from "hono/cors";
import { devAndProd } from "../utils/dev-and-prod";

export const corsMiddleware = cors({
  origin: devAndProd(
    [
      "http://localhost:5173",
      "http://localhost:4173",
      "http://localhost:3000",
      "http://localhost:4000",
    ],
    ["https://rumah.familya.id"]
  ),
  allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
  exposeHeaders: ["Content-Length"],
  allowHeaders: ["Content-Type", "Authorization"],
  maxAge: 600,
});
