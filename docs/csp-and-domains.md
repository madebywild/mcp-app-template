# CSP & Domains Configuration

This document explains how to configure Content Security Policy (CSP) for widgets in Skybridge MCP Apps.

## Overview

Apps run widgets in a sandboxed iframe with strict Content Security Policy. This ensures security but requires explicit configuration when your widget needs to access external resources.

## When to Configure CSP

Configure CSP when your widget needs to:

- **Fetch data from external APIs** → add to `connectDomains`
- **Load images, fonts, or scripts from CDNs** → add to `resourceDomains`
- **Embed external iframes** → add to `frameDomains`
- **Redirect to external sites** → add to `redirectDomains`

**Important**: Skybridge automatically includes your server's domain in the CSP. You only need to configure additional external domains.

## CSP Configuration Fields

### `resourceDomains`

Static assets (images, fonts, scripts, styles) loaded from external CDNs.

**Example**: `["https://cdn.openai.com", "https://fonts.googleapis.com"]`

### `connectDomains`

Domains for `fetch`/XHR requests made by the widget's client-side code.

**Example**: `["https://api.example.com"]`

**Note**: Server-side API calls in the handler function don't need CSP configuration - only client-side requests from the widget UI.

### `frameDomains`

Origins for iframe embeds. These require stricter app review.

**Example**: `["https://youtube.com", "https://maps.google.com"]`

### `redirectDomains`

External redirect destinations (skips safe-link modal).

**Example**: `["https://checkout.example.com"]`

## Configuration Example

Add CSP configuration to the `_meta.ui.csp` field when registering a widget:

```typescript
server.registerWidget("flight-search", {
  description: "Search for flights",
  _meta: {
    ui: {
      csp: {
        // APIs your widget calls via fetch/XHR
        connectDomains: ["https://api.flights.com"],
        // CDNs for images, fonts, scripts
        resourceDomains: ["https://cdn.flights.com", "https://fonts.googleapis.com"],
        // External sites for iframe embeds (stricter app review)
        frameDomains: ["https://maps.google.com"],
        // Allowed redirect destinations (skips safe-link modal)
        redirectDomains: ["https://booking.flights.com"],
      },
      // Removes default widget border
      prefersBorder: false,
    },
  },
}, { 
  inputSchema: { /* ... */ }
}, async (input) => { 
  // handler
});
```

## Starter Widget Example

The starter widget in this template includes `https://cdn.openai.com` in `resourceDomains`:

```typescript
server.registerWidget("starter", {
  description: "Starter widget",
  _meta: {
    ui: {
      prefersBorder: true,
      csp: {
        resourceDomains: ["https://cdn.openai.com"],
      },
    },
  },
}, {
  description: "Render a generic starter widget shell.",
  inputSchema: {},
}, async () => {
  // handler
});
```

## Priority & Merging

CSP arrays are **merged**, not overridden. User-specified domains are added to defaults:

```typescript
// Skybridge auto-includes: ["https://your-server.com"]
// You add: ["https://api.example.com"]
// Result: ["https://your-server.com", "https://api.example.com"]
```

## Advanced: Direct OpenAI Metadata Keys

For advanced control, you can use direct OpenAI metadata keys alongside `ui.*` configuration:

```typescript
_meta: {
  ui: { csp: { connectDomains: ["https://api.example.com"] } },
  // Direct keys override ui.* equivalents
  "openai/widgetDomain": "https://custom-domain.com",
}
```

**Priority order**: defaults < `ui.*` < direct `openai/*` keys.

## Common Patterns

### Loading External Fonts

```typescript
_meta: {
  ui: {
    csp: {
      resourceDomains: ["https://fonts.googleapis.com", "https://fonts.gstatic.com"],
    },
  },
}
```

### Fetching from Third-Party API

```typescript
_meta: {
  ui: {
    csp: {
      connectDomains: ["https://api.weather.com"],
    },
  },
}
```

### Embedding YouTube Videos

```typescript
_meta: {
  ui: {
    csp: {
      frameDomains: ["https://youtube.com", "https://www.youtube.com"],
    },
  },
}
```

## Troubleshooting

If your widget fails to load external resources:

1. Check browser console for CSP violation errors
2. Verify the domain is in the correct CSP array:
   - Images/fonts/scripts → `resourceDomains`
   - API calls → `connectDomains`
   - Iframes → `frameDomains`
   - Redirects → `redirectDomains`
3. Ensure domains include the full protocol (`https://`)
4. Rebuild the app after CSP changes

## Reference

For complete API documentation, see:
[Skybridge registerWidget API Reference](https://docs.skybridge.tech/api-reference/register-widget#csp-and-domains)
