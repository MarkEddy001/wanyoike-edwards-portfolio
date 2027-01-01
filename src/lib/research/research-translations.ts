import type { Locale } from "@/lib/i18n/locales";
import zhCN from "./translations/zh-CN";
import ja from "./translations/ja";
import ar from "./translations/ar";
import es from "./translations/es";
import fr from "./translations/fr";
import pt from "./translations/pt";
import ko from "./translations/ko";
import de from "./translations/de";
import hi from "./translations/hi";
import it from "./translations/it";

export type ResearchTopicTranslation = {
  title: string;
  why_it_matters: string;
  definition_and_mechanism: string;
  recent_developments: readonly string[];
  maturity: string;
  tradeoffs: readonly string[];
  portfolio_experiment: string;
  confidence: string;
  sources: readonly { source_type: string; supports: string }[];
};

export type ResearchLocaleTranslation = {
  editorialNote: string;
  topics: Record<string, ResearchTopicTranslation>;
};

export const researchTranslations = {
  "zh-CN": zhCN,
  ja,
  ar,
  es,
  fr,
  pt,
  ko,
  de,
  hi,
  it,
} satisfies Record<Exclude<Locale, "en">, ResearchLocaleTranslation>;
