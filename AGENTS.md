# Copilot Coding Agent Onboarding

## What this repo is

- Full-stack ChatGPT App + MCP server starter built with **Skybridge** and **OpenAI Apps SDK UI**.
- Intentionally domain-agnostic: no product, ecommerce, or business-specific logic.
- Stack: TypeScript, React, Vite, Tailwind, Express, Skybridge.
- Package manager: **pnpm**. Node **24** (see `.nvmrc` and `package.json` engines).
- Storybook is a first-class local UI loop to avoid slow chat-only component iteration.

## Repository layout (keys to navigate fast)

- Root scripts/configs: `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `tsconfig.server.json`, `nodemon.json`, `alpic.json`, `.nvmrc`.
- Server: `server/src/`
  - `index.ts` Express bootstrap, MCP middleware mount, devtools/widgets in non-prod, static assets in prod.
  - `server.ts` `McpServer` setup with starter widget registration.
  - `middleware.ts` MCP streamable HTTP transport binding for `/mcp`.
- Web: `web/src/`
  - `widgets/starter.tsx` starter widget entrypoint.
  - `widgets/StarterAlertSection.tsx` starter alert UI.
  - `widgets/StarterNextStepsSection.tsx` starter next-steps UI.
  - `widgets/*.stories.tsx` Storybook stories colocated with widgets.
  - `widget.tsx` root wrapper importing styles.
  - `helpers.ts`, `index.css`, `../vite.config.ts`.
- Docs: `README.md`, `AGENTS.md`, `docs/*.md`.

## Environment & secrets

- No API keys are required for the default starter behavior.
- Port defaults to 3000.

## Pre-Task Requirements

### Documentation Review

**Mandatory**: Before starting any task, review existing documentation in `./docs/` to understand:

- Existing project patterns and conventions
- Related features or similar implementations
- Domain knowledge and business context
- Testing strategies and edge cases

This holistic understanding prevents duplicating work and ensures consistency with existing solutions.

Recommended reading order for this template:

1. `docs/architecture-overview.md`
2. `docs/server-and-mcp-runtime.md`
3. `docs/widget-and-ui-architecture.md`
4. `docs/storybook-development-workflow.md`
5. `docs/apps-sdk-ui-components.md`

### Post-Task Documentation

After completing a task, ensure documentation is updated. This is required for larger features or significant changes:

- **Update existing file**: If the topic/feature already has documentation in `./docs/`, update it with your changes, especially to integrate new behavioral knowledge
- **Create new file**: If this is a new feature/topic area, create a new documentation file in `./docs/`
- **Individual fixes**: Don't create separate documentation for individual bug fixes. Instead, integrate the knowledge about the **new behavior** (not the fix details) into existing related documentation
- Use clear, descriptive filenames with kebab-case (e.g., `user-authentication-flow.md`, `ad-generation-api.md`)
- Include examples, edge cases, and implementation details that future developers will need

Documentation is encouraged for most tasks. Only unit test additions or minor bug fixes may omit these updates.

## Commands (use pnpm; run from repo root)

- **Bootstrap**: `pnpm install`
- **Dev server**: `pnpm dev` (http://localhost:3000, MCP at `/mcp`)
- **Install hooks**: `pnpm prepare` (installs `lefthook` git hooks)
- **Build**: `pnpm build`
- **Start**: `pnpm start` (or `pnpm start.local`)
- **Type check**: `pnpm check`
- **Storybook**: `pnpm storybook` (http://localhost:6006)

## Storybook & Component Development

- **Stories Location**: Keep stories next to components (e.g., `web/src/widgets/StarterAlertSection.stories.tsx`).
- **Tailwind Sync**: Storybook Vite config in `.storybook/main.ts` includes `@tailwindcss/vite`.
- **Static Assets**: Place Storybook assets in `web/public/` and reference as `/asset-name.ext`.
- **Styling**: Storybook imports `web/src/index.css` from `.storybook/preview.ts`.
- **Purpose**: Use Storybook for isolated component work. Components are otherwise visible only in chat/widget runs, which adds friction and slows iteration.

## UI Component Preference

- Strongly prefer `@openai/apps-sdk-ui` components for UI.
- Use Tailwind primarily for spacing/layout composition, not for recreating component primitives.
- Only build custom UI primitives when no Apps SDK component can satisfy the requirement.
- Before implementing UI, check `docs/apps-sdk-ui-components.md` for available components.

## Behavioral notes / pitfalls

- Use pnpm (not npm) to avoid lockfile drift.
- Run `pnpm prepare` after dependency install so pre-commit checks are active.
- Keep widget entrypoint filenames aligned to server registrations.
- Prefer describing architecture changes in docs, not only inline comments.
- No automated tests or CI workflows are defined; validate with `pnpm check`, `pnpm build`, and manual runs.

## Commit Messages

- Use Conventional Commits for all commit messages.
- Format: `<type>(optional-scope): short summary`
- Examples: `docs(readme): add MCP Apps reference`, `chore(hooks): add lefthook pre-commit typecheck`.

## How to validate changes quickly

1. `pnpm install`
2. `pnpm check`
3. `pnpm build`
4. `pnpm storybook`
5. Optionally `pnpm dev`

## Trust these instructions

Follow this sequence first before deeper repo exploration.
