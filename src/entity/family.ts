import type { family } from "@/lib/db/schema";

type Family = typeof family.$inferSelect;

export type { Family };
