# Portfolio localization and release-readiness audit

Audit date: 2026-12-07  
Audited branch: `redesign/visual-foundation`  
Audited commit: `6ce088e68235a196f7b8ba67902a9d68da5f6486`  
Main branch at audit: `0e22c45ffe893c32ceecca14657ea8291d81071c`

## Guardrails

- All implementation work remains on `redesign/visual-foundation`.
- Do not merge, rebase onto, or push changes to `main` without separate approval.
- Do not promote a Preview deployment to Production without separate approval.
- Preserve the existing visual design and working contact-form behavior unless a verified defect requires a change.
- Preserve names, dates, qualifications, email addresses, URLs, product names, technical identifiers and code.

## Current repository facts

- Next.js 15.3.7, App Router, React 18, TypeScript, Tailwind CSS.
- The current locale preference is held in browser localStorage by `LanguageProvider`.
- The selector contains 11 locales: `en`, `zh-CN`, `ja`, `ar`, `es`, `fr`, `pt`, `ko`, `de`, `hi`, `it`.
- English core dictionary has 76 keys; shared homepage dictionary has 31 keys. The 10 additional locale dictionaries contain these keys.
- The key-coverage script is `scripts/check-i18n.mjs`; it checks dictionary-key presence only. It does not prove that all rendered copy uses translation keys, that translations are non-empty or accurate, or that UI layouts work in each language.
- The current App Router pages are `/`, `/experience`, `/projects/[slug]`, and `/projects/sentinellab-ai`. There is no locale route segment such as `app/[locale]`.
- The root layout sets `<html lang="en">`. The browser-side provider changes `lang` and `dir` after hydration.
- The metadata in `src/app/layout.tsx` is English-only. There is no locale-specific `generateMetadata`, `hreflang` mapping or localized sitemap.
- Two English CV PDFs exist: `public/cv/Wanyoike-Mark-AI-Engineer-CV.pdf` and `public/cv/Wanyoike-Mark-ICT-Support-CV.pdf`. No translated CV files are present in the repository tree.
- Current branch is 150 commits ahead of `main` and 0 commits behind it. `main` was not changed during this audit.
- The latest Vercel status checks on the audited commit report success for both configured Vercel project contexts. This is not a substitute for manual testing of the Preview.
- No GitHub Actions workflow run was returned for the audited commit. A successful TypeScript/build result from GitHub Actions is therefore not confirmed by this audit.

## File-by-file findings

### 1. Experience page — incomplete

Primary file: `src/app/experience/page.tsx`

Already localized:
- Main page eyebrow, title and introduction.
- Section labels and some workflow headings.
- Four role titles and role summaries.
- Several navigation labels.

Still hardcoded in English:
- All responsibility bullets for NSSF, P.J Dave Flowers and CMC Motors.
- Role organizations, locations, dates where they are natural-language content (dates and proper names should remain factually unchanged, but their presentation can be localized).
- System tags and explanatory notes for all four role cards.
- The five interactive support-workflow stage titles and descriptions.
- The four infrastructure service titles and explanations (DNS, DHCP, Active Directory and Hyper-V).
- Section markers/headings and supporting captions.
- SentinelLab explanatory paragraph and some page navigation labels.
- Relevant accessibility names and button state descriptions.

Acceptance: all visible and interactive experience content changes with the selected locale; role facts, organizations and dates remain accurate.

### 2. Homepage — incomplete

Primary files:
- `src/app/page.tsx`
- `src/lib/data.ts`
- `src/components/i18n/home-content.ts`

Already localized:
- Shared dictionary content such as selected section descriptions, contact copy, action labels and research descriptions.
- The translation-key audit confirms shared homepage keys exist for each configured locale.

Still requiring a rendered-copy audit and localization:
- Skill-group titles, descriptions, evidence links and network/constellation instructions.
- Interactive skill-network labels, selected-skill panel labels and close controls.
- Capability card titles and descriptions.
- Project-card titles, status labels, summaries, calls to action and stack descriptions where they are human-facing.
- Impact metrics labels, subtitles and explanatory notes.
- Timeline and experience descriptions.
- Education, certifications, Cisco badge labels and additional programme headings/descriptions.
- Research-feed headings, labels, captions and editorial text not already bound to locale content.
- Contact form labels, placeholders, validation/error/success states and fallback instructions.
- Footer, floating controls, announcement bar and remaining accessible names.
- SVG/image alternative text and all user-facing tooltips.

The data in `src/lib/data.ts` is currently English. Technical names, tools, organization names, credentials and identifiers should be preserved; explanatory prose should be localized.

Acceptance: a full page scan in each locale finds no unintended English user-facing copy, including expanded/interacted states.

### 3. Project cards and case studies — incomplete

Primary files:
- `src/lib/data.ts` (project card data)
- `src/app/projects/[slug]/page.tsx` (six data-driven case studies)
- `src/app/projects/sentinellab-ai/page.tsx` (dedicated SentinelLab page)

The data-driven case-study slugs are:
- `kenyadata-pro`
- `afya`
- `secure-authentication`
- `jamboswap`
- `ai-agent-security`
- `loopdrive`

SentinelLab AI has a separate page.

Still required:
- Localize every case-study eyebrow, headline, overview, status, section title, body, bullet and scope note.
- Localize project-card title, status, summary, CTA and presentation labels.
- Localize all interactive module names, descriptions, tags, workflow labels and status explanations on SentinelLab.
- Localize case-study navigation, source/demo/presentation labels and footer links.
- Add locale-aware route handling without breaking current project URLs.
- Preserve factual limitations and distinguish prototypes, in-development work and deployed projects.

Consistency review: the card for the DEX project uses a DEX title and `/projects/jamboswap` route, while the case study calls it JamboSwap. Confirm intended public naming before changing either.

Acceptance: all seven case-study pages render fully in every locale and retain correct working project links.

### 4. Locale routing and SEO — incomplete; architecture work required

Primary files:
- `src/app/layout.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/lib/site-url.ts`
- App Router page files listed above.

Current limitations:
- Locale selection is client-side only and stored in localStorage.
- Initial server HTML is English (`lang="en"`).
- Metadata is English-only.
- No locale-prefixed route structure or locale-aware static params.
- No alternate-language `hreflang` metadata.
- Sitemap contains only the root, experience route and project paths without language variants.

Required:
- Implement stable locale-specific URLs (for example, `/fr/`, `/ja/`, `/ar/`) while retaining a deliberate compatibility plan for existing English URLs.
- Validate locale parameters and provide a safe default/404 behavior.
- Make page content and metadata use the same server-visible locale.
- Generate localized titles, descriptions, Open Graph and Twitter metadata.
- Add canonical URLs and correct alternate-language links.
- Generate sitemap entries for every supported locale and equivalent page.
- Preserve API routes, public assets and CV download URLs during routing changes.

Architecture reference: Next.js 15 App Router internationalization guide and Metadata API.

Acceptance: each locale has a crawlable URL, correct server-rendered language, unique localized metadata, canonical and hreflang links, and sitemap coverage.

### 5. Accessibility and Arabic RTL — partially present, not complete

Primary files:
- `src/components/i18n/LanguageProvider.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`
- `src/app/experience/page.tsx`
- `src/app/projects/[slug]/page.tsx`
- `src/app/projects/sentinellab-ai/page.tsx`
- `src/components/site/Navbar.tsx`
- `src/components/site/FloatingControls.tsx`
- `src/components/site/LanguageSwitcher.tsx`
- `src/components/site/AnnouncementBar.tsx`

The provider sets `document.documentElement.dir` to `rtl` for Arabic after hydration. CSS has a small number of RTL selectors, but the inspected stylesheet has no logical-property usage for margin, padding or inset. Several layouts still use physical left/right utilities.

Required:
- Replace direction-sensitive physical spacing/alignment with logical properties where appropriate.
- Review navigation, dropdowns, cards, diagrams, forms, floating controls, icons and reading order in RTL.
- Localize every `aria-label`, title, tooltip, SVG label and visually hidden instruction.
- Verify keyboard operation, focus order, menu semantics, contrast and reduced-motion behavior.
- Test long strings, line wrapping and button/card overflow in all scripts.

Acceptance: Arabic is readable and navigable in RTL on mobile and desktop; all other locales retain correct LTR behavior.

### 6. CV translations — not started

Current files:
- `public/cv/Wanyoike-Mark-AI-Engineer-CV.pdf`
- `public/cv/Wanyoike-Mark-ICT-Support-CV.pdf`

Required:
- Extract and review both English source PDFs before translating.
- Produce translated versions for all 10 additional locales, keeping English originals.
- Preserve qualifications, employer names, dates, role scope, project status and factual claims.
- Use suitable fonts for CJK, Arabic and Devanagari scripts.
- Check text extraction, page breaks, layout, links and readability in every generated PDF.
- Add locale-aware download links and clear language labels.

Acceptance: 22 translated PDFs (two CVs × 11 locales including the English originals) are present, readable and linked correctly. No factual details are invented or altered.

### 7. Translation quality and automation — partial

Current:
- `scripts/check-i18n.mjs` checks that locale dictionaries contain the English key sets.
- `.github/workflows/portfolio-ci.yml` runs dependency installation, dictionary coverage, TypeScript and production build.

Gaps:
- The script does not scan rendered components for untranslated hardcoded copy.
- It does not detect blank values, English fallback leakage, or incorrect translations.
- No automated browser/e2e test suite is configured in `package.json`.
- The CI workflow does not run a lint step or a UI regression suite.
- No locale-by-locale screenshot/visual review is recorded.
- README language documentation is stale: it lists Traditional Chinese, while the current selector contains Simplified Chinese and Arabic.

Required:
- Strengthen translation checks to detect missing/empty keys and enforce an explicit translation inventory.
- Add automated route and language-switch tests.
- Add accessibility checks and responsive smoke tests.
- Run typecheck, lint, tests and production build in CI.
- Update README and maintain a translation/release checklist.
- Conduct human review of terminology, grammar, date/number formats and text expansion.

Acceptance: CI passes and the recorded manual QA matrix is complete for every page and locale.

## Release test matrix

Required before Preview approval:
- Dictionary coverage and no English fallback leakage.
- TypeScript check, lint, automated tests and production build.
- All routes load in all 11 locales.
- Navigation, language switching, anchors, project links and CV downloads work.
- Contact form validation, success/failure and email fallback are verified without exposing secrets.
- Arabic RTL and all other LTR layouts are reviewed on mobile and desktop.
- PDF text and visual rendering checked.
- Metadata, canonical, hreflang and sitemap validated.
- No console errors, broken assets or horizontal overflow.

## Deployment gates

1. Complete changes only on `redesign/visual-foundation`.
2. Run local/CI checks and inspect the generated build.
3. Push the branch and inspect Vercel Preview logs and URL.
4. Manually test the Preview against the release matrix.
5. Provide a results report and wait for explicit approval before any merge or Production promotion.

No Production deployment or merge to `main` is authorized by this audit.
