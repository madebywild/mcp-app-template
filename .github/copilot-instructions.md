# Copilot Coding Agent Onboarding

## What this repo is

- Full-stack ChatGPT App + MCP server starter built with **Skybridge** and **OpenAI Apps SDK UI**.
- Intentionally domain-agnostic: no product, ecommerce, or business-specific logic.
- Stack: TypeScript, React, Vite, Tailwind, Express, Skybridge.
- Package manager: **pnpm**. Node **24** (see `.nvmrc` and `package.json` engines).

## Repository layout (keys to navigate fast)

- Root: configuration and scripts (package.json, lockfile, build and lint config, and project-level settings).
- `server/`: backend code and MCP server registrations.
- `web/`: frontend code, widgets, components, and Storybook configuration.
- `docs/` and top-level markdown files: documentation and onboarding guides.

These are the primary areas to inspect when getting started; the project is deliberately lightweight and focused on a simple server + web widget structure.

## Environment & secrets

- No API keys are required for the default starter behavior.
- Port defaults to 3000.

## Commands (use pnpm; run from repo root)

- **Bootstrap**: `pnpm install`
- **Dev server**: `pnpm dev` (http://localhost:3000, MCP at `/mcp`)
- **Build**: `pnpm build`
- **Start**: `pnpm start` (or `pnpm start.local`)
- **Type check**: `pnpm check`
- **Storybook**: `pnpm storybook` (http://localhost:6006)

## Storybook & Component Development

- **Stories Location**: Keep stories next to components (e.g., `web/src/widgets/StarterWidget.stories.tsx`).
- **Tailwind Sync**: Storybook Vite config in `.storybook/main.ts` includes `@tailwindcss/vite`.
- **Static Assets**: Place Storybook assets in `web/public/` and reference as `/asset-name.ext`.
- **Styling**: Storybook imports `web/src/index.css` from `.storybook/preview.ts`.

## Behavioral notes / pitfalls

- Use pnpm (not npm) to avoid lockfile drift.
- Keep widget entrypoint filenames aligned to server registrations.
- No automated tests or CI workflows are defined; validate with `pnpm check`, `pnpm build`, and manual runs.

## How to validate changes quickly

1. `pnpm install`
2. `pnpm check`
3. `pnpm build`
4. `pnpm storybook`
5. Optionally `pnpm dev`

## Trust these instructions

Follow this sequence first before deeper repo exploration.
