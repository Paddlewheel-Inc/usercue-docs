# AGENTS.md

Instructions for AI coding agents working on the UserCue docs, and for the people who run them. Human contributors should follow the same rules.

This repo is the documentation site for [UserCue](https://github.com/Paddlewheel-Inc/usercue), at docs.usercue.app. It is open source under the MIT licence. Everything you write here is public: pages, commit messages, PR text and review replies.

## How the site works

- [OtterPad](https://otterpad.app) builds and hosts the site from this repo. There is no site code here and nothing to install.
- Each page is one `.mdx` file, and its path is its address: `boards/tags.mdx` is `/boards/tags`, and `boards/index.mdx` is `/boards`.
- `docs.json` holds the sidebar order, the logo, the colour, the links under the sidebar and the redirects. A page missing from `navigation` still builds, but it doesn't show in the sidebar.
- Images and videos are in `images/`. Use them with a site path, for example `/images/Paddlewheel-Settings.png`.
- Pages are written in UK English. Old addresses under `/en-US/` and `/en-CA/` redirect to the same page.
- To credit a page's author, end it with a `---` line and then `Authored by [Name](https://github.com/username).`
- A push to `main` publishes the site. A pull request from a branch in this repo gets a preview, linked in a comment and in the OtterPad check. Pull requests from forks don't get one.

## Writing a page

1. **Describe what the app does today.** Check every claim against the code in [Paddlewheel-Inc/usercue](https://github.com/Paddlewheel-Inc/usercue) or a running instance. That includes setting names, permission names, limits, defaults, paths and API fields. Don't document from a PR description, a changelog line or a guess, and don't describe features that aren't released or merged.
2. **Use the app's exact words.** Buttons, tabs and settings are in bold as they appear in the app (**Download backup**, **Replace and restore**). Settings are named by tab, for example "Settings, Branding". Paths, env vars, API fields and file names go in backticks (`/admin/settings/backups`, `PUBLIC_URL`).
3. **Follow the shape of the pages around it.** Frontmatter has `title`, `description` and `sidebarTitle`. Start with one or two sentences that say where the feature is and who can use it. Use `##` sections, tables for options and limits, and `<Steps>` for anything done in order.
4. **Say who can do it.** Name the permission or role a feature needs, and what other people see instead.
5. **Cover security points plainly.** Say what is encrypted, what backups leave out, and what needs `PUBLIC_URL` or HTTPS. Use a `<Callout>` only for things that will break or leak if missed. Most pages have none.
6. **Link related pages** with site paths (`/settings/notifications#email-templates`), not full URLs.
7. **Add the page to `navigation` in `docs.json`**, in the right group.

Never put real API keys, tokens, email addresses, server addresses or customer data in examples. Use placeholders like `uc_xxxxxxxx` and `example.com`. Screenshots must come from a local or demo workspace.

## Writing style

- UK spelling, sentence case headings, and "UserCue" with a capital C.
- Short sentences in the active voice. Address the reader as "you".
- No em dashes or en dashes. Use a full stop, a comma or a colon.
- Plain words. Avoid "leverage", "utilize", "robust", "seamless", "enhance", "comprehensive", "delve" and "crucial".
- Give the number. "Restores are capped at 2 GB" says more than "large restores are limited".
- No emojis, no marketing copy, and no "simply" or "just" in front of a step.
- Don't bold every other phrase. Bold is for UI labels.

## Check your work

Open the pull request's preview and read each page you changed as a reader would. Check the following:

- the OtterPad check passes, with no warnings for your pages
- links and anchors work
- tables and `<Steps>` render
- the page appears in the sidebar
- it reads well in light and dark, on a desktop and on a phone

If you couldn't check something against the app, say so in the PR.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). Write the summary in lowercase, imperative, with no full stop. Page changes use `docs` with the section as scope. Changes to `docs.json` that aren't about a page use `chore`.

```
docs(roadmap): explain dragging cards between columns
docs(api): remove the client libraries section
chore: change the accent colour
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
- Don't edit `LICENSE` or the README's licence and trademark sections unless asked.
- When you finish, report what you changed, what you checked with the actual results, and what you couldn't check.
