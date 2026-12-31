export const supportedLanguages = [
  { code: "en", label: "English", native: "English" },
  { code: "zh-CN", label: "Simplified Chinese", native: "简体中文" },
  { code: "ja", label: "Japanese", native: "日本語" },
  { code: "ar", label: "Arabic", native: "العربية" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "ko", label: "Korean", native: "한국어" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "it", label: "Italian", native: "Italiano" },
] as const;

export type Locale = (typeof supportedLanguages)[number]["code"];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return supportedLanguages.some((language) => language.code === value);
}
