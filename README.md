# Wanyoike Mark Edwards — Portfolio

A Next.js 15 portfolio for software engineering, AI, automation and ICT systems work.

## What makes this portfolio distinctive

This site is a Nairobi-based software and ICT portfolio that combines a public professional profile with working interface pieces already in the code: a per-letter rotating name, an interactive 3D systems globe, a flipping technology showcase, locale-prefixed pages for 11 languages including Arabic RTL, honest project status labels, two role-specific CV downloads, and a contact form that can deliver through Resend or fall back to the visitor’s email app.

## Stack

- Next.js 15 App Router, React 18 and TypeScript
- Tailwind CSS and Lucide icons
- Bun for dependency management
- Vercel for preview and production deployments

## Local development

```bash
bun install --frozen-lockfile
bun run dev
```

Before committing, run:

```bash
bun run typecheck
bun run build
```

GitHub Actions runs the TypeScript check and production build for pushes to `main` and `redesign/visual-foundation`, and for pull requests targeting `main`.

## Updating portfolio projects

Most project cards are maintained in `src/lib/data.ts` in the `projects` array.

For a project update:

1. Add or update its title, status label, summary, stack and links in `projects`.
2. Keep the project status accurate (for example, prototype, in development or deployed).
3. For a detailed case study, add the matching slug to the `details` map in `src/app/projects/[slug]/page.tsx`.
4. Use a project URL that matches the case-study slug, such as `/projects/example-project`.
5. Add verified screenshots and a working demo or repository link where available.
6. Run `bun run typecheck` and `bun run build`, then review the Vercel Preview deployment before merging.

The portfolio intentionally distinguishes prototypes and work in progress from production systems. Keep that distinction in future edits.

## Contact form email delivery

The contact form supports server-side delivery through Resend. Configure these environment variables in Vercel:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Private Resend API key |
| `CONTACT_FROM_EMAIL` | Yes | Sender address on a domain verified with Resend |
| `CONTACT_TO_EMAIL` | No | Destination inbox; defaults to the portfolio email address |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical public site URL used for metadata, robots and sitemap |

Add the email variables to both Preview and Production environments, then redeploy. Never commit API keys or place them in variables prefixed with `NEXT_PUBLIC_`.

If Resend is not configured, the contact form falls back to opening the visitor's email application with the message prefilled. This fallback does not send the email automatically.

## Languages

The floating language control supports English, Simplified Chinese, Japanese, Spanish, French, Portuguese, Korean, German, Hindi and Italian. The current static dictionary localizes shared navigation, key homepage headings, the hero statement, contact labels and floating controls. Detailed project/experience narratives and downloadable CV files still require their own translated copy before the site can be described as fully translated.

Language preference is stored in the visitor's browser.

## SEO and launch checks

- `/sitemap.xml` is generated from the project links and primary pages.
- `/robots.txt` allows public pages and disallows the contact API.
- The custom not-found page is in `src/app/not-found.tsx`.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production domain before launch.

## Branch workflow

Develop on `redesign/visual-foundation`. Keep `main` unchanged until the preview has passed the build and manual review. Use Vercel Preview deployments for QA before any production release.
