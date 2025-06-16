export const snakeToCamel = (str: string) =>
  str.replace(/_([a-z])/g, (match, p1) => p1.toUpperCase());
