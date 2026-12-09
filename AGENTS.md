<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

Instructions for AI coding agents working on the UserCue docs, and for the people who run them. Human contributors should follow the same rules.

This repo is the documentation site for [UserCue](https://github.com/Paddlewheel-Inc/usercue), at docs.usercue.app. It is open source under the MIT licence. Everything you write here is public: pages, commit messages, PR text and review replies.

## How the site works

- Next.js 16 and Fumadocs, run with Bun. No environment variables are needed.
- Each page is one `.mdx` file in `src/docs/`. Each folder has a `meta.json` that sets the sidebar order. A page missing from `meta.json` still builds, but it doesn't show in the sidebar.
- Pages are written once in UK English. `src/lib/remark-spelling.ts` rewrites regional words for the US (`/en-US/...`) and Canadian (`/en-CA/...`) versions. The word list is in `src/lib/spelling.ts`. If you use a word with a regional spelling that isn't listed, add it there.
- An optional `author:` in the frontmatter credits a page. Its key must exist in `src/data/authors.ts`.

```sh
bun install
bun dev              # http://localhost:3000
bun run lint         # Biome
bun run build        # production build, also catches broken MDX
```

## Writing a page

1. **Describe what the app does today.** Check every claim against the code in [Paddlewheel-Inc/usercue](https://github.com/Paddlewheel-Inc/usercue) or a running instance. That includes setting names, permission names, limits, defaults, paths and API fields. Don't document from a PR description, a changelog line or a guess, and don't describe features that aren't released or merged.
2. **Use the app's exact words.** Buttons, tabs and settings are in bold as they appear in the app (**Download backup**, **Replace and restore**). Settings are named by tab, for example "Settings, Branding". Paths, env vars, API fields and file names go in backticks (`/admin/settings/backups`, `PUBLIC_URL`).
3. **Follow the shape of the pages around it.** Frontmatter has `title`, `description` and `sidebarTitle`. Start with one or two sentences that say where the feature is and who can use it. Use `##` sections, tables for options and limits, and `<Steps>` for anything done in order.
4. **Say who can do it.** Name the permission or role a feature needs, and what other people see instead.
5. **Cover security points plainly.** Say what is encrypted, what backups leave out, and what needs `PUBLIC_URL` or HTTPS. Use a `<Callout>` only for things that will break or leak if missed. Most pages have none.
6. **Link related pages** with site paths (`/settings/notifications#email-templates`), not full URLs.
7. **Add the page to `meta.json`** in the right place.

Never put real API keys, tokens, email addresses, server addresses or customer data in examples. Use placeholders like `uc_xxxxxxxx` and `example.com`. Screenshots must come from a local or demo workspace.

## Writing style

- UK spelling, sentence case headings, and "UserCue" with a capital C.
- Short sentences in the active voice. Address the reader as "you".
- No em dashes or en dashes. Use a full stop, a comma or a colon.
- Plain words. Avoid "leverage", "utilize", "robust", "seamless", "enhance", "comprehensive", "delve" and "crucial".
- Give the number. "Restores are capped at 2 GB" says more than "large restores are limited".
- No emojis, no marketing copy, and no "simply" or "just" in front of a step.
- Don't bold every other phrase. Bold is for UI labels.

## Site code

The React and TypeScript in `src/app`, `src/components` and `src/lib` follow the same rules as the app:

- Biome formats and lints everything, so run `bun run lint` and `bun run format`. Don't run Prettier over files.
- Write almost no comments. Add one only when the reason can't be seen from the code.
- Avoid new dependencies. If you need one, say why in the PR.
- Check changes in a browser in light and dark themes, at desktop and phone width, and in all three languages.

## Check your work

Before you say a change is done:

```sh
bun run lint
bun run build
```

Then open each page you changed in `bun dev` and read it as a reader would. Check the following:

- links and anchors work
- tables and `<Steps>` render
- the US and Canadian versions spell things correctly
- the page appears in the sidebar

If you couldn't check something against the app, say so in the PR.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). Write the summary in lowercase, imperative, with no full stop. Page changes use `docs` with the section as scope. Site code uses `feat` or `fix`.

```
docs(roadmap): explain dragging cards between columns
docs(api): remove the client libraries section
fix: clear the Biome lint errors in site code
```

One logical change per commit. Don't add `Co-Authored-By:` trailers or "Generated with" lines for AI tools.

## Pull requests

- **Pair docs with the feature.** When a PR in the app repo changes something users see, open a docs PR that covers it. Link the two (for example "Covers usercue#67") so they can merge together.
- **Keep it focused.** One feature, or one release's worth of changes, per PR. No drive-by rewording of pages you didn't need to touch.
- **Start from current `main`.** Rebase before you open the PR.
- **Title.** Use Conventional Commits.
- **Description.** Fill in the template. List the pages you added or changed, and what you checked them against.
- **Reviews.** Reply to every review comment, including automated ones. Either fix the point or explain why not.
- **Using AI.** AI is fine to use, but you are responsible for every sentence. Read the rendered pages before you open the PR. A page that describes settings the app doesn't have is worse than no page.

## Security problems

If you find a security problem in UserCue while writing docs, don't put it in a page, an issue or a PR. Follow the app's [SECURITY.md](https://github.com/Paddlewheel-Inc/usercue/blob/main/SECURITY.md).

## Rules for agents

- Do only what you were asked. If you notice another page is out of date, mention it, but don't rewrite it in the same change.
- Don't push, open PRs, comment on issues, or merge unless the person running you asked you to.
- Don't edit `LICENSE`, the README's licence and trademark sections, or `Dockerfile` unless asked.
- When you finish, report what you changed, what you checked with the actual results, and what you couldn't check.
