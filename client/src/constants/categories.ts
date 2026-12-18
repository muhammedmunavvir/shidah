export const STORE_CATEGORIES = [
  "Churidhar",
  "Pakistani",
  "Abaya",
  "Kurtis",
] as const;

export type StoreCategory = (typeof STORE_CATEGORIES)[number];
