# New portfolio project — content checklist

Use this checklist when adding a project to `src/lib/data.ts` and its matching case-study entry in `src/app/[locale]/projects/[slug]/page.tsx`.

## Project card

- **ID / slug:**
- **Title:**
- **Status:** prototype / in development / deployed / completed
- **Date or period:**
- **One-sentence summary:**
- **Technology stack:**
- **Case-study route:** `/projects/<slug>`
- **Repository URL:** only if public and verified
- **Live demo URL:** only if currently reachable
- **Presentation or video:** optional

## Case study

1. Problem or opportunity
2. Intended users and context
3. What was actually implemented
4. Architecture and verified technology choices
5. Key decisions and trade-offs
6. Testing and evidence
7. Current limitations
8. Next steps

## Accuracy checks

- Distinguish a prototype from a production system.
- Do not describe planned features as implemented.
- Do not claim a database, integration, deployment or metric without evidence.
- Check every external link before publishing.
- Use screenshots from the actual project; do not use generated interface screenshots as implementation evidence.
- Keep personal, client and organisation data private unless publication is authorised.

## Release checks

- [ ] Update the project card in `src/lib/data.ts`.
- [ ] Add or update the matching case-study slug.
- [ ] Confirm the sitemap includes the project route.
- [ ] Run `bun run typecheck`.
- [ ] Run `bun run build`.
- [ ] Review the Vercel Preview on desktop and mobile.
- [ ] Confirm links, images, status labels and wording.
