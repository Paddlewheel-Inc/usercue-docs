<div align="left">

  <img src="https://cdn.paddlewheel.org/brand/brandfull.svg" height="25px"/>

</div>

# usercue-docs

[![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-black.svg?logo=next.js)](https://nextjs.org)
[![Bun](https://img.shields.io/badge/Bun-black.svg?logo=bun)](https://bun.sh)

The documentation site for **UserCue**, the feedback board from Paddlewheel. It covers installation, the workspace, boards, the changelog, settings, integrations, sign-in, and the API. It's built with Next.js and Fumadocs and runs on Bun.

---

## Getting started

### Prerequisites

- [Bun](https://bun.sh) ≥ 1.4

### Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/Paddlewheel-Inc/usercue-docs.git
   cd usercue-docs
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Start the development server:

   ```bash
   bun dev
   ```

   The site will be available at `http://localhost:3000`.

> [!TIP]
> No environment variables are required. Run `bun run build && bun start` to serve the production build locally before deploying.

---

## Scripts

| Command           | Description                                |
| ----------------- | ------------------------------------------ |
| `bun dev`         | Start the dev server with HMR              |
| `bun run build`   | Build for production                       |
| `bun start`       | Serve the production build                 |
| `bun run lint`    | Check code with Biome                      |
| `bun run format`  | Format code with Biome                     |

---

## Docker

```bash
docker build -t usercue-docs .
docker run -p 3000:3000 usercue-docs
```

---

## Contributing

Fixes, new pages, and bug reports are welcome.

Before opening a pull request:

1. Run `bun run lint` and confirm there are no errors.
2. Keep changes small and focused.
3. Add a new page as an `.mdx` file in the right folder of `src/docs/`, and add its name to that folder's `meta.json`. A page missing from `meta.json` is still built at its address, but it doesn't show in the sidebar.

Found a bug or have an idea? [Open an issue](https://github.com/Paddlewheel-Inc/usercue-docs/issues), or chat with us on [Discord](https://discord.gg/paddlewheel).

---

## Tech stack

| Layer         | Technology                                             |
| ------------- | ------------------------------------------------------ |
| Framework     | [Next.js 16](https://nextjs.org)                       |
| Docs engine   | [Fumadocs](https://fumadocs.dev) (MDX)                |
| Runtime       | [Bun](https://bun.sh)                                  |
| Styling       | [Tailwind CSS v4](https://tailwindcss.com)             |
| Components    | [Base UI](https://base-ui.com) · Lucide icons          |
| Linting       | [Biome](https://biomejs.dev)                           |
| Language      | TypeScript                                             |

---

## Repository structure

```
usercue-docs/
├── src/
│   ├── docs/              # All docs pages (one .mdx file per page)
│   ├── app/               # Next.js app router (routes, API)
│   ├── components/        # Shared UI (MDX, TOC, sidebar, etc.)
│   ├── layouts/           # Page layouts
│   └── lib/               # Helpers (source, urls, hotkey, etc.)
├── public/                # Static assets
├── Dockerfile             # Bun-based production image
├── next.config.ts         # Next.js + Fumadocs config
└── package.json
```

### Docs sections

| Section              | Path                         |
| -------------------- | ---------------------------- |
| Getting started      | `src/docs/getting-started/`  |
| Workspace            | `src/docs/workspace/`        |
| Boards               | `src/docs/boards/`           |
| Changelog            | `src/docs/changelog/`        |
| Integrations         | `src/docs/integrations/`     |
| Settings             | `src/docs/settings/`         |
| OAuth                | `src/docs/oauth/`            |
| API                  | `src/docs/api.mdx`           |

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
* **Fumadocs:** Built using [Fumadocs](https://fumadocs.dev/) ([Repository](https://github.com/fuma-nama/fumadocs) | [License](https://github.com/fuma-nama/fumadocs/blob/main/LICENSE))
* **Next.js:** Built on [Next.js](https://nextjs.org/) ([Repository](https://github.com/vercel/next.js))
* **Respective rights:** All third-party libraries, software, trademarks, and logos referenced or used in this project are the property of their respective owners.

---

<div align="center">
  <sub>Maintained by <a href="https://github.com/Paddlewheel-Inc">Paddlewheel Inc</a></sub>
</div>
