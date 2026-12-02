# waande.com

Ayowande's portfolio site. Next.js 15 (App Router), React 19 and TypeScript, with plain CSS and no UI library. It deploys to Vercel, and every PR gets a preview deployment.

- `src/app/`: routes (`(home)/` holds the home, about, work and side-quests pages), plus `home.css` with the site tokens
- `src/components/`: one folder per area (`landing`, `about`, `case`, `side-quests`, `not-found`)
- `waande-*-handoff/`: approved design handoffs from Claude Design, used as references only
- `scripts/`: one-off image and font export scripts

Commands: `npm run dev`, `npm run typecheck`, `npm run build`. Typecheck and build must both pass before you open a PR.

## More than one agent works on this repo

Ayo designs in the Claude app. Sometimes the agent there builds the design, and sometimes Claude Code in VS Code on Ayo's Mac does. Both push to the same GitHub repo. These rules keep them from overwriting each other:

1. **Start from the latest `main`.** Run `git fetch origin && git switch main && git pull` before you branch. Never build on a stale checkout.
2. **Work on a new branch, never on `main`.** Name it `feat/<area>-<thing>` (for example `feat/side-quests-page`) or `fix/…` or `chore/…`. Push it and open a PR. Ayo merges PRs. Agents never merge.
3. **One feature, one agent.** Before you start, run `gh pr list` and `git branch -r`. If an open PR or branch already covers the same section or files, stop and ask Ayo. Don't start a second version.
4. **Continue, don't redo.** If Ayo asks for changes to work that is already on a branch or PR, check out that branch and add commits to it.
5. **Keep PRs small and limited to one area.** Don't reformat, rename or "tidy" files outside the feature. Unrelated edits to shared files (`home.css`, `layout.tsx`, `content.ts`, `sitemap.ts`) are the main source of merge conflicts.
6. **If `main` moves while you work,** rebase your branch onto `origin/main` and fix the conflicts yourself. Keep the changes already on `main`, because they are newer.

## Building from a design handoff

1. Put the handoff in the repo root as `waande-<feature>-handoff/`. Commit it on its own first as `chore(handoff): add the approved <feature> handoff`, then build in separate `feat(...)` commits.
2. The handoff HTML is a reference. Rebuild it with the site's tokens, fonts and components (`.sec-head`, `.label`, the focus ring and so on). Don't paste its CSS or markup wholesale, and don't port its preview chrome (switcher bars, its own nav).
3. Before building, diff the reference against the live code. Handoffs are often packaged from older designs and quietly undo choices Ayo has already made.

### Live-site decisions that win over any handoff

Keep these even if a reference shows something different. List each difference in the PR description:

- The floating nav pill is always visible. Some references hide it until the hero scrolls away.
- The footer reads "Built by Ayowande", not "Designed and built by hand, mostly".
- The phone gutter is 16px. References often keep the browser's 8px body margin.
- The case-study hero fact label is "Company", not "Client". The Arctic Edge H1 is the short version.
- `--faint` is darker in both themes, for WCAG AA contrast. Don't lighten it.
- Hover effects go inside `@media (hover:hover)`.
- Side quests show no years or status.

If a reference conflicts with the live site anywhere else, ask Ayo before building.

## Quality bar

- Check the work at 1280px and at 390px, in light and in dark mode, and with `prefers-reduced-motion`. Animations only run while on screen (IntersectionObserver) and are off under reduced motion.
- Interactive elements have visible focus rings. Headings don't skip levels.
- Use the real images from `public/` in place of a reference's drawn or placeholder art.
- New routes go into `src/app/sitemap.ts` and the 404 page's "did you mean" list (`src/components/not-found/routes.ts`).

## Commits and PRs

- Commits use Conventional Commits with a scope and a plain lowercase summary, for example `feat(home): pin the kind words notes to the board`.
- PR description sections:
  - **What**: the changes, grouped by page or section
  - **Where it differs from `<reference>.html`**: every deliberate departure from the handoff and why
  - **Checked**: typecheck and build results, plus the viewports and themes you screenshotted
- Write copy in plain language and avoid em-dashes in new site copy. Case studies and blog posts follow the `case-study` and `ux-writing` skills in `.claude/skills/`.
