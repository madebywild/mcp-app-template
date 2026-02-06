# Apps SDK UI Components

Concise reference of installed ChatGPT Apps SDK UI components for this repo.

- Package: `@openai/apps-sdk-ui`
- Version source: `package.json`
- Type definitions source: `node_modules/@openai/apps-sdk-ui/dist/types/components`

## Use This First

When building UI in this codebase, prefer these components over custom Tailwind markup. Add custom styling only when a required pattern is not available.

## Component Inventory

### Feedback and Messaging

- `Alert`
- `EmptyMessage`
- `Indicator`
- `ShimmerText`

### Actions and Navigation

- `Button`
- `TextLink`
- `Menu`
- `Popover`
- `Tooltip`
- `Transition`

### Inputs and Selection

- `Input`
- `Textarea`
- `Checkbox`
- `Switch`
- `RadioGroup`
- `Select`
- `SelectControl`
- `SegmentedControl`
- `Slider`
- `DatePicker`
- `DateRangePicker`
- `TagInput`

### Content and Presentation

- `Avatar`
- `Badge`
- `CodeBlock`
- `Image`
- `Markdown`
- `Icon`

### App Integration

- `AppsSDKUIProvider`

## Quick Import Examples

```tsx
import { Alert } from "@openai/apps-sdk-ui/components/Alert";
import { Badge } from "@openai/apps-sdk-ui/components/Badge";
import { Button, ButtonLink } from "@openai/apps-sdk-ui/components/Button";
import { EmptyMessage } from "@openai/apps-sdk-ui/components/EmptyMessage";
import { IconName } from "@openai/apps-sdk-ui/components/Icon";
```

## Practical Rule for Agents

1. Start with Apps SDK UI components.
2. Use Tailwind only for layout spacing and minor composition.
3. Introduce bespoke UI only when no Apps SDK component fits.
