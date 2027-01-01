import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const provider = read("../src/components/i18n/LanguageProvider.tsx");
const localeConfig = read("../src/lib/i18n/locales.ts");
const home = read("../src/components/i18n/home-content.ts");
const homeData = read("../src/components/i18n/home-data-content.ts");
const homeUi = read("../src/components/i18n/home-ui-content.ts");
const homeExtra = read("../src/components/i18n/home-extra-content.ts");
const homeLayout = read("../src/components/i18n/home-layout-content.ts");
const homeShowcase = read("../src/components/i18n/home-showcase-content.ts");
const homeControls = read("../src/components/i18n/home-controls-content.ts");
const experienceContent = read("../src/components/i18n/experience-content.ts");
const interiorContent = read("../src/lib/i18n/interior-page-content.ts");
const portfolioExpansionContent = read("../src/lib/i18n/portfolio-expansion-content.ts");
const researchPage = read("../src/app/[locale]/research/page.tsx");
const researchData = read("../src/lib/research/research-data.ts");
const researchLocaleFiles = Object.fromEntries(languages.filter((locale) => locale !== "en").map((locale) => [locale, read("../src/lib/research/translations/" + locale + ".ts")]));

function objectEnd(source, open) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = open; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "\`") quote = char;
    else if (char === "{") depth += 1;
    else if (char === "}" && --depth === 0) return index;
  }
  throw new Error("Unclosed object in translation source.");
}

function objectAfter(source, marker) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) throw new Error("Missing translation object: " + marker);
  const open = source.indexOf("{", markerIndex);
  return source.slice(open, objectEnd(source, open) + 1);
}

function localeObject(source, locale) {
  const key = locale === "zh-CN" ? '"zh-CN"' : locale;
  const match = new RegExp('(?:^|\\n)\\s*' + key + '\\s*:\\s*\\{').exec(source);
  if (!match) return null;
  const open = source.indexOf("{", match.index + match[0].length - 1);
  return source.slice(open, objectEnd(source, open) + 1);
}

function keysOf(object) {
  return new Set([...object.matchAll(/(?:^|[,{]|\n)\s*["\']?([A-Za-z][A-Za-z0-9.-]*)["\']?\s*:/g)].map((match) => match[1]));
}

const languages = [...localeConfig.matchAll(/\{ code: "([^"]+)"/g)].map((match) => match[1]);
const englishCore = keysOf(objectAfter(provider, "const en: Record<CoreMessageKey, string> ="));
const dictionaries = objectAfter(provider, "const dictionaries:");
const extended = objectAfter(provider, "const extendedTranslations:");
const homeTranslations = objectAfter(home, "export const homeContentTranslations");
const homepageModules = [
  ["home data", homeData],
  ["home interface", homeUi],
  ["home extra content", homeExtra],
  ["home layout", homeLayout],
  ["technology showcase", homeShowcase],
  ["floating controls", homeControls],

];
const englishHome = keysOf(localeObject(homeTranslations, "en") ?? "");
const englishExperience = keysOf(objectAfter(experienceContent, "const en:"));
const interiorTranslations = objectAfter(interiorContent, "const translations:");
const portfolioExpansionTranslations = objectAfter(portfolioExpansionContent, "const translations:");
const researchPageTranslations = objectAfter(researchPage, "const pageLabels:");
const researchLabelKeys = ["fieldNote", "agentBrowserMeta", "runtimeMeta", "trackIndex", "editorialNote"];
const researchTopicIds = [...researchData.matchAll(/"id": "(track-\\d+)"/g)].map((match) => match[1]);
const researchArticleFields = ["title", "why_it_matters", "definition_and_mechanism", "recent_developments", "maturity", "tradeoffs", "portfolio_experiment", "confidence", "sources", "source_type", "supports"];

const failures = [];
const researchRenderingIssues = [];
if (researchTopicIds.length !== 10) researchRenderingIssues.push({ expectedTopics: 10, found: researchTopicIds.length });
if ((researchPage.match(/localizedTopics\\.map\\(\\(topic, index\\) =>/g) ?? []).length !== 2) researchRenderingIssues.push({ issue: "Research page must render localizedTopics in both the overview and article sections." });
if (/Research articles are currently maintained in English|researchTopics\\.map\\(\\(topic, index\\) =>/.test(researchPage)) researchRenderingIssues.push({ issue: "Research page still contains an English-only article fallback." });
for (const locale of languages) {
  if (locale === "en") continue;
  const coreKeys = new Set([
    ...keysOf(localeObject(dictionaries, locale) ?? ""),
    ...keysOf(localeObject(extended, locale) ?? ""),
  ]);
  const missingCore = [...englishCore].filter((key) => !coreKeys.has(key));
  const localeHome = keysOf(localeObject(homeTranslations, locale) ?? "");
  const missingHome = [...englishHome].filter((key) => !localeHome.has(key));
  const experienceMarker = locale === "zh-CN" ? "const zhCN:" : locale === "pt" ? "const pt:" : "const " + locale + ":";
  const localeExperience = keysOf(objectAfter(experienceContent, experienceMarker));
  const missingExperience = [...englishExperience].filter((key) => !localeExperience.has(key));
  const missingHomepage = homepageModules.flatMap(([name, source]) => {
    const english = keysOf(objectAfter(source, "const en:"));
    const translated = keysOf(localeObject(objectAfter(source, "const translations:"), locale) ?? "");
    const missing = [...english].filter((key) => !translated.has(key));
    return missing.length ? [{ module: name, missing }] : [];
  });
  const interiorKeys = keysOf(localeObject(interiorTranslations, locale) ?? "");
  const missingInteriorPages = ["services", "story"].filter((key) => !interiorKeys.has(key));
  const expansionKeys = keysOf(localeObject(portfolioExpansionTranslations, locale) ?? "");
  const localeResearch = localeObject(researchPageTranslations, locale) ?? "";
  const researchKeys = keysOf(localeResearch);
  const missingResearch = researchLabelKeys.filter((key) => !researchKeys.has(key));
  const localeResearchArticles = researchLocaleFiles[locale] ?? "";
  const topicBlocks = [...localeResearchArticles.matchAll(/"(track-\\d+)":\\{/g)];
  const missingResearchArticles = researchTopicIds.flatMap((id) => {
    const index = localeResearchArticles.indexOf(`"${id}":`);
    if (index < 0) return [id];
    const next = topicBlocks.find((match) => match.index > index + id.length + 3);
    const block = localeResearchArticles.slice(index, next?.index ?? localeResearchArticles.length);
    return researchArticleFields.filter((field) => !new RegExp(`"${field}"\\\\s*:`).test(block)).map((field) => `${id}.${field}`);
  });
  const emptyResearch = researchLabelKeys.filter((key) => new RegExp("(?:^|[,\\n])\\s*" + key + "\\s*:\\s*[\"']\\s*[\"']").test(localeResearch));
  const missingExpansionPages = ["story", "services"].filter((key) => !expansionKeys.has(key));
  if (missingCore.length || missingHome.length || missingHomepage.length || missingExperience.length || missingInteriorPages.length || missingExpansionPages.length || missingResearch.length || emptyResearch.length || missingResearchArticles.length) {
    failures.push({ locale, missingCore, missingHome, missingHomepage, missingExperience, missingInteriorPages, missingExpansionPages, missingResearch, emptyResearch, missingResearchArticles });
  }
}

if (!languages.includes("en") || languages.length !== 11) {
  failures.push({ languageCount: languages.length, languages });
}
if (researchRenderingIssues.length) failures.push({ researchRenderingIssues });
if (failures.length) {
  console.error("Translation coverage check failed:");
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}
console.log("Translation dictionaries are complete: " + languages.length + " locales, " + englishCore.size + " core keys, " + englishHome.size + " shared home keys, " + homepageModules.length + " homepage content modules, experience, Services, Build Story, expanded portfolio content and all ten Research articles.");
