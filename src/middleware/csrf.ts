import { csrf } from "hono/csrf";
import { devAndProd } from "@/utils/dev-and-prod";

export const csrfMiddleware = csrf({
  origin: (origin) => {
    // Allow familya.id, app.familya.id, and localhost with http or https
    const allowedOrigins = devAndProd(
      [/^http:\/\/localhost(:\d+)?$/],
      [/^https?:\/\/familya\.id$/, /^https?:\/\/app\.familya\.id$/]
    );

    return allowedOrigins.some((pattern) => pattern.test(origin));
  },
});
