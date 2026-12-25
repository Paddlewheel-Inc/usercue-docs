<div align="left">

  <img src="https://cdn.paddlewheel.org/brand/brandfull.svg" height="25px"/>

</div>

# usercue-docs

[![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](./LICENSE)

The documentation for **UserCue**, the feedback board from Paddlewheel. It covers installation, the workspace, boards, the changelog, settings, integrations, sign-in, and the API.

Read it at [docs.usercue.app](https://docs.usercue.app). [OtterPad](https://otterpad.app) builds and hosts the site from this repo, so there's nothing to install or run.

---

## Editing the docs

Every page is one `.mdx` file. To change one:

1. Edit the page on GitHub or in a clone, on a new branch.
2. Open a pull request. OtterPad checks the pages and comments with a link to a preview.
3. Merge it. The live site updates from `main`.

People in the UserCue workspace on OtterPad can edit pages there too. Those edits arrive here as commits.

> [!NOTE]
> Pull requests from forks don't get a preview. A maintainer checks them before merging.

---

## Contributing

Fixes, new pages, and bug reports are welcome.

Before opening a pull request:

1. Read [AGENTS.md](AGENTS.md). It covers how pages are written, for people as well as coding agents.
2. Keep changes small and focused.
3. Add a new page as an `.mdx` file in the right folder, and list it under `navigation` in `docs.json`. A page that isn't listed still gets an address, but it doesn't show in the sidebar.

Found a bug or have an idea? [Open an issue](https://github.com/Paddlewheel-Inc/usercue-docs/issues), or chat with us on [Discord](https://discord.gg/paddlewheel).

---

## Repository structure

```
usercue-docs/
├── docs.json              # Sidebar, logo, colour, links and redirects
├── index.mdx              # Introduction
├── getting-started/       # Quickstart, installation, environment
├── workspace/             # Statuses, triage, tasks, filters, roadmap
├── boards/                # Suggestions, comments, tags, profiles and more
├── changelog/             # Changelog and its Markdown reference
├── integrations/          # Webhooks, GitHub, Linear, Jira, import and more
├── settings/              # One page for each settings tab
├── oauth/                 # Sign-in with Discord, GitHub, Google or your app
├── api.mdx                # REST API
├── images/                # Images and videos used in pages
└── logo/                  # The logo in the sidebar
```

The Next.js site that served these pages until December 2026 is on the [`fumadocs`](https://github.com/Paddlewheel-Inc/usercue-docs/tree/fumadocs) branch.

---

## Changelog

See [GitHub Releases](https://github.com/Paddlewheel-Inc/usercue-docs/releases) for the changelog.

---

## Licence and legal

Copyright (c) 2026 Paddlewheel Inc.

This repository is open-source software licensed under the [MIT License](LICENSE).

### Trademarks and branding
The Paddlewheel name, logo, and associated branding are protected trademarks and intellectual property of Paddlewheel Inc. Standard open-source permissions granted under the MIT License do not grant rights to use Paddlewheel trademarks or logos without prior written consent.

### Third-party acknowledgements
* **Respective rights:** All third-party libraries, software, trademarks, and logos referenced or used in this project are the property of their respective owners.

---

<div align="center">
  <sub>Maintained by <a href="https://github.com/Paddlewheel-Inc">Paddlewheel Inc</a></sub>
</div>
