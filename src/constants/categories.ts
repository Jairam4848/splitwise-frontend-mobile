export const CATEGORIES = [
  "food",
  "rent",
  "travel",
  "utilities",
  "shopping",
  "other",
  "groceries",
  "vegetables",
  "poultry",
  "emi",
  "internet",
] as const;
export type Category = (typeof CATEGORIES)[number];
