export const CATEGORIES = [
  "food",
  "rent",
  "travel",
  "utilities",
  "shopping",
  "other",
] as const;
export type Category = (typeof CATEGORIES)[number];
