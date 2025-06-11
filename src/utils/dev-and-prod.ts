export const devAndProd = <T>(devValue: T, prodValue: T): T => {
  const isDev = process.env.NODE_ENV === "development";

  return isDev ? devValue : prodValue;
};
