# Conventions & Standards

## Naming Conventions

| Item | Convention | Example |
|---|---|---|
| React components | PascalCase | `DrawingToolbar` |
| Styled components (style files) | PascalCase | `Root`, `ToolButton`, `SearchPaper` |
| Hooks | camelCase prefixed `use` | `useMapUrlSync` |
| Utilities | camelCase | `parseCoordinates` |
| Constants | SCREAMING_SNAKE_CASE | `DEFAULT_MAP_ZOOM` |
| TypeScript interfaces | PascalCase | `MapUrlState`, `DrawingToolbarProps` |
| TypeScript types | PascalCase | `DrawingTool` |
| Style files | `ComponentName.style.ts` | `Login.style.ts` |
| Barrel files | `index.ts` | `src/hooks/index.ts` |

---

## File Conventions

### Components
Every component folder contains:
```
ComponentName/
├── ComponentName.tsx          # Component implementation
├── ComponentName.style.ts     # All styled() components
├── index.ts                   # Re-exports the component
├── interfaces/                # Component-specific interfaces
│   ├── ComponentNameProps.ts
│   └── index.ts
└── constants/                 # Component-specific constants (if needed)
    ├── componentName.constants.ts
    └── index.ts
```

Local `hooks/` or `utils/` subdirectories are added when a hook/utility is used only by that component.

---

## Exports

**Always use named exports. Default exports are banned.**

```ts
// ✅ Correct
export const MyComponent = () => (...);

// ❌ Banned — triggers ESLint error
export default MyComponent;
```

This is enforced by the `no-restricted-syntax` ESLint rule.

---

## Arrow Function Style

**Use expression bodies when the function body is only a return statement.**

```ts
// ✅ Correct — expression body
export const App = () => <AppRouter />;

// ❌ Wrong — unnecessary block body
const App = () => {
  return <AppRouter />;
};
```

This is enforced by the `arrow-body-style: ["error", "as-needed"]` ESLint rule.

Functions with multiple statements (hooks, handlers) keep block bodies:
```ts
// ✅ Correct — block body needed here
export const MyComponent = () => {
  const [value, setValue] = useState('');
  const handleChange = () => setValue('');
  return <input onChange={handleChange} />;
};
```

---

## Styling (`ComponentName.style.ts`)

Style files export **MUI styled components**, not plain style object maps.

```ts
// ✅ Correct — styled component
export const Root = styled(Box)({
  width: '100vw',
  height: '100vh',
  overflow: 'hidden',
  position: 'relative',
});

// ❌ Wrong — sx object map
export const mapPageStyles = {
  root: {
    width: '100vw',
    ...
  } satisfies SxProps<Theme>,
};
```

For theme-aware styles, use the theme callback:
```ts
export const Subtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0.5),
}));
```

For dynamic styles based on props, use `shouldForwardProp` + typed props:
```ts
export const ToolButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'isActive',
})<{ isActive: boolean }>(({ theme, isActive }) => ({
  backgroundColor: isActive ? theme.palette.primary.main : 'transparent',
}));
```

Use `styled('form')`, `styled('div')` etc. when the rendered HTML element matters.

---

## Interfaces

**Never define interfaces inside component files.**

Interfaces that belong to a single component live in a dedicated `interfaces/` subfolder:

```
ComponentName/
└── interfaces/
    ├── ComponentNameProps.ts    # Props interface
    ├── OtherLocalInterface.ts   # Other local interface
    └── index.ts                 # Barrel export
```

Shared interfaces that are used across multiple components live in the global `src/interfaces/` folder.

---

## Constants

**Never define constants inline inside component files** (except JSX-specific values like icon maps).

Constants that belong to a single component live in a dedicated `constants/` subfolder:

```
ComponentName/
└── constants/
    ├── componentName.constants.ts
    └── index.ts
```

Shared constants live in `src/constants/`.

---

## Barrel Files
Every folder that exports code must have an `index.ts` re-exporting its public API:
```ts
// Good
export { DrawingToolbar } from './DrawingToolbar';

// Bad — deep import
import { DrawingToolbar } from './components/DrawingToolbar/DrawingToolbar';
```

---

## ESLint Rules (Strict)

| Rule | Level | Purpose |
|---|---|---|
| `arrow-body-style: ["error", "as-needed"]` | error | Expression bodies where possible |
| `no-restricted-syntax` (ExportDefaultDeclaration) | error | Ban default exports |
| `@typescript-eslint/no-unused-vars` | error | No dead variables |
| `@typescript-eslint/no-empty-function` | error | No empty functions |
| `@typescript-eslint/no-explicit-any` | warn | Avoid `any` |
| `unused-imports/no-unused-imports` | error | Clean imports |
| `react-hooks/rules-of-hooks` | error | Hooks rules |
| `react-hooks/exhaustive-deps` | warn | Dependency arrays |
| `no-console` (except warn/error) | warn | No debug logs |
| `prefer-const` | error | Immutable bindings |
| `eqeqeq` | error | Strict equality |

---

## TypeScript

- `strict: true` is enabled (includes `noUnusedLocals`, `noUnusedParameters`).
- Prefer `type` imports for type-only imports (`import type { Foo } from ...`).
- Avoid `any` — use `unknown` and narrow with type guards.
- Use `satisfies` only for inline validation (not as a replacement for styled components).

---

## Prettier

Prettier is configured with `printWidth: 100` and formats automatically on save via VSCode.  
Run manually: `npm run format`.

Config file: [`.prettierrc`](../.prettierrc)  
VSCode settings: [`.vscode/settings.json`](../.vscode/settings.json)

---

## Package Version Policy

All packages are kept at the latest stable version **within their current major version**. Major version upgrades (e.g., React 18 → 19, MUI 6 → 7, ESLint 8 → 10) are tracked but deferred until a dedicated migration task is planned, because they introduce breaking API changes requiring significant rewrites.

Packages currently at latest within their major:
- `react` / `react-dom` — `18.3.1` (latest 18.x; React 19 available)
- `@mui/material` — `6.5.0` (latest 6.x; MUI 7 available)
- `eslint` — `8.57.1` (latest 8.x; ESLint 10 uses flat config only)
- `react-router-dom` — `6.30.x` (latest 6.x; v7 has new router model)
- `vite` — `5.4.x` (latest 5.x; Vite 6/7 available)
