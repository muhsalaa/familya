import type { user } from "@/lib/db/schema";

type User = typeof user.$inferSelect;

export type { User };
