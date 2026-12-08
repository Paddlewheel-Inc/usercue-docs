import { defineI18n } from "fumadocs-core/i18n";
import { DEFAULT_LANGUAGE, LANGUAGES } from "./spelling";

export const i18n = defineI18n({
  languages: [...LANGUAGES],
  defaultLanguage: DEFAULT_LANGUAGE,
  hideLocale: "default-locale",
  parser: "dot",
});
