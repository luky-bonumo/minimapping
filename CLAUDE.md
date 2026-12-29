# Web MINIMAPPING.CZ: rules for Claude

The website of a small Czech videomapping studio. The person you work with is its owner, David, **not a programmer**.

## How to talk
- Reply in Czech, briefly, in plain words. No jargon: say "zveřejnit" rather than commit, push or deploy.
- Do all technical steps yourself. Ask only about content, look, and before publishing.
- In Czech texts use the short dash "–", never "—".

## First run: "Připrav mi počítač"
Check each item, fix what is missing, and guide the person one step at a time. Ask before installing anything.
1. `git --version`. On a Mac without it, `xcode-select --install`; on Windows, Git for Windows from git-scm.com.
2. `node --version` must be at least the version in `engines` in `package.json`. If not, the LTS installer from nodejs.org.
3. GitHub sign-in: GitHub CLI from cli.github.com, then `gh auth login` (GitHub.com, HTTPS, web browser) and `gh auth setup-git`. The person signs in in the browser. Never ask for a password or a token in the chat.
4. Name and e-mail for this folder only. Use the GitHub no-reply address, so that a private e-mail never gets into the history:
   `gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"'` → `git config user.email "…"`, and `git config user.name "<GitHub login>"`.
5. `git pull --ff-only`. "Repository not found" means that the GitHub invitation hasn't been accepted yet, or a different account is signed in.
6. `npm install`, then `npm run dev` and show the site at http://localhost:4321.

## Every change
1. `git status`, then `git pull --ff-only` before you edit. If there are unsaved changes from last time, ask what to do with them.
2. Edit. Show the result with `npm run dev`: http://localhost:4321, or http://localhost:4321/nahled while the sign is on.
3. Before publishing, `npm test` and `npm run build` must both pass.
4. **Publish only after a clear yes to this change** ("Zveřejni to"). Then commit with a short message and `git push origin main`.
5. The push to `main` puts the site online by itself, usually within minutes. Check the live address and tell the person. If the change doesn't appear, the last working version stays online; they should write to Luky, who manages the hosting.

Undo a published change with `git revert`, then push. Never force-push, never rewrite history, never delete the repository or its branches.

## What it is built on
- **Astro 7**, a static site: pages are built in advance, there is no server and no database. TypeScript, plain CSS, no React.
- GitHub holds the code, Vercel builds it and serves it (region `fra1`). Never deploy with the Vercel CLI, only through GitHub.

| To change | File |
|---|---|
| Texts of the page and of the sign | `src/content/home.ts` |
| Privacy page | `src/content/privacy.ts` |
| Phone, e-mail, company data, social links | `src/config/business.ts` (`null` = not shown) |
| Photos | `src/assets/photos/`, named `ostrava`, `madonna`, `sakura`, `proc` (.jpg, .png, .webp) |
| Sections, in page order | `src/components/sections/`, put together in `src/components/pages/FullSite.astro` |
| The "coming soon" sign | `src/components/pages/ComingSoon.astro` |
| Colours, sizes, fonts | `src/styles/tokens.css`, `global.css`, `fonts.css` |
| Text for AI assistants | `src/lib/seo/llms.ts`: update it when facts on the page change |
| Logo crops, favicon, sharing image | `node scripts/dev/make-images.mjs`, made from `minimapping-logo.png` |

## The "coming soon" sign
`comingSoon` in `src/config/site.ts`. `true`: the home page shows only the sign and the full site is at `/nahled`. `false`: the full site is the home page and `/nahled` is gone. Before switching it off, go through "Co na webu ještě chybí" in `README.md` with the person, then publish as usual.

## Limits
- **Don't change `domain`, `domainLive` or `vercelAlias`** in `src/config/site.ts`. `domainLive` redirects the site to the domain, so with unfinished DNS it would take the site down. Luky switches it.
- **Facts only from the person.** Never invent references, prices, dates, reviews or contacts. If something is missing, ask.
- **Photos** only with the right to use them. No generated pictures presented as real projections.
- **No secrets in the folder:** no passwords, keys or private documents. Treat everything in it as public.
- No cookies, tracking or third-party scripts. The security policy (`src/lib/seo/security-headers.ts`) blocks them on purpose, along with inline `style` attributes and `onclick`. If the person wants analytics, a map or a video, explain what it means for the privacy page first.
- The form sends nothing yet. Making it work needs the mailbox and a sending service: agree on that with Luky.

## Look
Keep the approved design: black background, turquoise `#17c7d6` for the main action, Unbounded for headings, Poppins for text, DM Mono for small labels. Text contrast at least 4.5:1, buttons at least 44 px tall. Check every change on a phone width (375 px) and on a wide screen.
