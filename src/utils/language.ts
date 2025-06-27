export const translateManually = ({
  lang,
  en,
  id,
}: {
  lang: "en" | "id";
  en: string;
  id: string;
}) => {
  return lang === "en" ? en : id;
};
