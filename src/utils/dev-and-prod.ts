export const devAndProd = (devValue: any, prodValue: any) => {
  const isDev = process.env.NODE_ENV === "development";

  return isDev ? devValue : prodValue;
};
