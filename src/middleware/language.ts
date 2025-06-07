import { languageDetector } from "hono/language";

export const languageMiddleware = languageDetector({
  supportedLanguages: ["en", "id"],
  fallbackLanguage: "en",
  lookupQueryString: "lang",
  lookupCookie: "lang",
});
