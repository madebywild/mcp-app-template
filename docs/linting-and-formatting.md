# Linting and Formatting

This project uses [Biome](https://biomejs.dev/) for code linting and formatting. Biome is a fast, modern toolchain that combines the functionality of ESLint and Prettier in a single tool.

## Why Biome?

- **Fast**: Written in Rust, Biome is significantly faster than traditional JavaScript-based tools
- **All-in-one**: Combines linting and formatting in a single tool
- **Zero config**: Works out of the box with sensible defaults
- **Compatible**: Can be integrated into existing workflows easily

## Configuration

The Biome configuration is stored in `biome.json` at the root of the project. Key settings include:

- **Indentation**: 2 spaces
- **Line width**: 80 characters
- **Quotes**: Double quotes
- **Semicolons**: Always
- **Trailing commas**: Always
- **Arrow parentheses**: Always

## Available Scripts

### Check (Lint + Format)

```bash
pnpm biome:check
```

Runs both linting and formatting checks without making changes. This is the command used in the pre-commit hook.

### Fix All Issues

```bash
pnpm biome:fix
```

Automatically fixes all linting and formatting issues that can be fixed safely.

### Lint Only

```bash
# Check for linting issues
pnpm lint

# Fix linting issues
pnpm lint:fix
```

### Format Only

```bash
# Check formatting
pnpm format

# Fix formatting
pnpm format:fix
```

## Pre-commit Hooks

The project uses [lefthook](https://github.com/evilmartians/lefthook) for Git hooks. Before each commit, the following checks run automatically:

1. TypeScript type checking (`pnpm check`)
2. Biome linting and formatting (`pnpm biome:check`)

If either check fails, the commit will be blocked until the issues are resolved.

## IDE Integration

### VS Code

Install the [Biome VS Code extension](https://marketplace.visualstudio.com/items?itemName=biomejs.biome):

```
code --install-extension biomejs.biome
```

The extension will automatically format your code on save and show linting errors inline.

### Other Editors

Biome provides integrations for many popular editors. See the [official documentation](https://biomejs.dev/guides/integrate-in-editor/) for setup instructions.

## Rules and Conventions

Biome enforces a comprehensive set of linting rules including:

- **Correctness**: Catches potential bugs and invalid code
- **Style**: Enforces consistent code style
- **Complexity**: Identifies overly complex code
- **Suspicious**: Detects code that looks wrong or unusual

### Custom Rules

Some rules are configured as warnings rather than errors:

- `noDoubleEquals`: Warns about using `==` instead of `===`
- `noExplicitAny`: Warns about explicit `any` types in TypeScript
- `useTemplate`: Warns about string concatenation that could use template literals

## Troubleshooting

### Conflicts with Other Tools

If you have ESLint or Prettier configurations from other projects, make sure they don't conflict with Biome. This project does not use ESLint or Prettier.

### Performance Issues

Biome is designed to be fast, but if you experience slowness:

1. Check that you're running the latest version: `pnpm biome --version`
2. Consider using the `includes` pattern in `biome.json` to limit the files checked
3. Report performance issues to the [Biome GitHub repository](https://github.com/biomejs/biome)

## Migration from ESLint/Prettier

If you're migrating from ESLint and Prettier:

1. Remove ESLint and Prettier configurations (`.eslintrc.*`, `.prettierrc.*`)
2. Uninstall ESLint and Prettier packages
3. Update your scripts to use Biome commands
4. Run `pnpm biome:fix` to format all existing code
5. Commit the changes

## Learn More

- [Biome Documentation](https://biomejs.dev/)
- [Biome CLI Reference](https://biomejs.dev/reference/cli/)
- [Biome Configuration Reference](https://biomejs.dev/reference/configuration/)
