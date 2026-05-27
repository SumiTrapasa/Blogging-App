export const BlogFilters = {
  ALL: "all",
  MINE: "mine",
} as const;

export type BlogFilterType = (typeof BlogFilters)[keyof typeof BlogFilters];
