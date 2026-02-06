# Storybook Development Workflow

Storybook is the primary low-friction loop for UI work in this template.

## Why Storybook is important here

Without Storybook, widget components are mostly visible only through chat/app runtime, which adds interaction overhead and slows iteration.

Storybook enables:

- Isolated component rendering.
- Faster visual feedback for UI changes.
- Easier props/state scenario coverage through stories.
- Safer UI work without needing active MCP chat runs for every tweak.

## Configuration summary

- Config file: `.storybook/main.ts`
  - Uses `@storybook/react-vite`.
  - Adds `@tailwindcss/vite` plugin.
  - Defines `@` alias to `web/src`.
  - Serves static assets from `web/public`.
- Preview file: `.storybook/preview.ts`
  - Imports `web/src/index.css` for Tailwind + Apps SDK UI styles.

## Story colocating convention

- Keep stories next to components:
  - `web/src/widgets/StarterAlertSection.tsx`
  - `web/src/widgets/StarterAlertSection.stories.tsx`
- Current starter stories:
  - `StarterAlertSection.stories.tsx`
  - `StarterNextStepsSection.stories.tsx`

## Recommended UI development loop

1. Build or update widget component in `web/src/widgets/`.
2. Add/update story args and scenarios in colocated story file.
3. Run `pnpm storybook` and iterate visually.
4. Validate in runtime with `pnpm dev` when integration behavior matters.

## Relationship to chat/runtime testing

- Storybook is best for component composition and styling.
- Runtime chat testing is still required for end-to-end MCP behavior, tool output wiring, and real widget invocation paths.
