# Widget and UI Architecture

This document covers how widget UI code is organized and connected to MCP tool output.

## Frontend structure

- `web/src/widget.tsx`: required root wrapper; imports `index.css` and returns children.
- `web/src/helpers.ts`: creates typed helpers via `generateHelpers<AppType>()`.
- `web/src/widgets/starter.tsx`: widget entrypoint mounted with `mountWidget`.
- `web/src/widgets/StarterAlertSection.tsx`: starter alert/promo block.
- `web/src/widgets/StarterNextStepsSection.tsx`: starter guidance block.

## Typed contract bridge

`helpers.ts` imports `AppType` from `server/src/server.ts` and generates typed frontend hooks:

- `useToolInfo<"starter">()` in widget entrypoints.
- Keeps frontend output access aligned with server registration names and return structure.

## Rendering pattern

1. Widget entrypoint reads tool output via `useToolInfo`.
2. Entrypoint normalizes defaults for optional fields.
3. Entrypoint renders composable presentational sections.
4. `mountWidget` mounts wrapped tree inside `<Widget>` root.

This pattern keeps runtime integration logic small and reusable while keeping UI components focused on presentation.

## Styling model

File: `web/src/index.css`

- Imports `tailwindcss`.
- Imports `@openai/apps-sdk-ui/css`.
- Uses `@source` directives so Tailwind scans Apps SDK UI and local widget files.

Guideline:

- Prefer `@openai/apps-sdk-ui` primitives (`Alert`, `Button`, `EmptyMessage`, etc.).
- Use Tailwind mainly for layout and composition.

## Naming and alignment rules

- Widget registration key in `server/src/server.ts` should align with widget entrypoint file (`starter` -> `web/src/widgets/starter.tsx`).
- Keep stories next to component files.
- Keep output fields in server handlers intentionally stable to reduce frontend fallback logic.
