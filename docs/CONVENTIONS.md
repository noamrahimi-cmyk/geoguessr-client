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

**Never use `export type` in barrel re-exports — always use regular `export`.**

```ts
// ✅ Correct
export { Coordinates } from './map.interfaces';

// ❌ Banned — use regular export
export type { Coordinates } from './map.interfaces';
```

Note: `isolatedModules` is intentionally absent from `tsconfig.json` to allow regular `export {}` for type-only re-exports.

**Exception — type alias declarations**: A `type` alias declaration *must* use the `type` keyword. This is unavoidable syntax, not a convention violation.

```ts
// ✅ Correct — type alias declaration must use `type`
export type RouteKey = keyof typeof ROUTES;
```

**Type aliases cannot be re-exported through barrel files** with `export { X }`. They have no runtime value and would cause a `SyntaxError` in the browser. If a type alias is needed in another file, import it directly from its source:

```ts
// ✅ Correct — import type alias directly from source
import { RouteKey } from '@/constants/routes.constants';

// ❌ Will crash at runtime — type aliases cannot be barrel-re-exported as values
// (Do not add `export { RouteKey }` to constants/index.ts)
```

---

## Conditional Side Effects

**Use `&&` instead of `if` for single-statement side effects.**

```ts
// ✅ Correct
error && setError(null);
event.key === 'Enter' && handleSearch();

// ❌ Wrong
if (error) setError(null);
if (event.key === 'Enter') handleSearch();
```

**Exception — guard clauses** (`return`, `throw`) always use `if`:

```ts
// ✅ Correct — guard clause keeps if
if (!map) return;
if (!match) throw new Error('...');
```

---

## Array Existence Checks

**Use `array.length` to check if an array has items, not `array[0]`.**

```ts
// ✅ Correct
items.length && process(items[0]);

// ❌ Wrong — index access as a boolean
items[0] && process(items[0]);
```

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

**Never define constants inline inside component files.**

Icon nodes (JSX) belong inside the constants file alongside the tool config they describe — not as a separate inline map inside the component.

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

Page-level `components/index.ts` barrels expose all sub-components and local hooks in a single import:
```ts
// MapPage/components/index.ts
export { CoordinateSearchBar } from './CoordinateSearchBar';
export { DrawingToolbar } from './DrawingToolbar';
export { MapView } from './MapView';
export { useMapUrlSync } from './MapView/hooks';

// MapPage.tsx usage
import { CoordinateSearchBar, DrawingToolbar, MapView, useMapUrlSync } from './components';
```

---

## Logging

**Never use `console.log` for user-facing events.** All events must go through the centralized logging service.

**`useLogger` is the single public logging API.** Use it in any React component or hook:

```ts
const { log } = useLogger();

// Single-stage events — no stage argument
log('search', inputValue);
log('copy', coordinateString);

// Multi-stage events — always pass 'sending' then 'received'
log('upload', JSON.stringify({ fileName, sizeKB }), 'sending');
log('upload', JSON.stringify({ url }), 'received');
```

`useLogger` automatically attaches the authenticated user from `AuthContext`. Falls back to an anonymous user when no session is active — never pass user data manually.

**Services and utilities must not log.** They are pure I/O layers. If you need to log around a service call, do it in the hook that calls the service (e.g. `useImageUpload`).

**Do not call `sendLog` from application code.** It is an internal transport used only by `useLogger`.

`console.warn` and `console.error` remain allowed for internal/operational messages (e.g. network failures inside the log service itself).

---

## React Compiler — No useCallback or useMemo

The project uses the React Compiler (`babel-plugin-react-compiler`). The compiler automatically infers and applies memoization at build time, making manual `useCallback` and `useMemo` calls redundant and noisy.

**Do not use `useCallback` or `useMemo` anywhere in the codebase.** Write plain functions and variables instead:

```ts
// ✅ Correct — compiler handles memoization
const handleClick = () => {
  doSomething();
};

// ❌ Wrong — manual memoization is unnecessary with the React Compiler
const handleClick = useCallback(() => {
  doSomething();
}, []);
```

```ts
// ✅ Correct
const value: SomeType = { ...state, doA, doB };

// ❌ Wrong
const value = useMemo<SomeType>(() => ({ ...state, doA, doB }), [state, doA, doB]);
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
| `@typescript-eslint/consistent-type-imports: ['error', { prefer: 'no-type-imports' }]` | error | Ban `import type` |
| `unused-imports/no-unused-imports` | error | Clean imports |
| `react-hooks/rules-of-hooks` | error | Hooks rules |
| `react-hooks/exhaustive-deps` | warn | Dependency arrays |
| `@typescript-eslint/no-unused-expressions: ['error', { allowShortCircuit: true }]` | error | Allow `&&` side-effects, ban standalone expressions |
| `no-console` (except warn/error) | warn | No debug logs |
| `prefer-const` | error | Immutable bindings |
| `eqeqeq` | error | Strict equality |

---

## Import Organization

Imports are organized into labeled sections with single-line comments. The full ordering is:

### External imports (in this exact order)

| Group comment | Package(s) |
|---|---|
| `// React` | `react`, `react-dom/client` |
| `// React Router` | `react-router-dom` |
| `// React Leaflet` | `react-leaflet` |
| `// TanStack` | `@tanstack/react-query`, `@tanstack/react-query-devtools` |
| `// MUI` | `@mui/material` (including `styled`, `ThemeProvider`, `createTheme`) |
| `// MUI Icons` | `@mui/icons-material` |
| `// MUI CSS` | `import CssBaseline from '@mui/material/CssBaseline'` (deep import exception) |
| `// Leaflet` | `leaflet` |
| `// Leaflet Draw` | `leaflet-draw` |
| `// Leaflet CSS` | `leaflet/dist/leaflet.css`, `leaflet-draw/dist/leaflet.draw.css`, `./leaflet.config` |

Only include groups that are actually used in the file.

### Internal imports (in this exact order)

Within each group, `@/` (global) imports come before `./` (local) imports.

| Group comment | Example |
|---|---|
| `// Pages` | `import { Login } from '@/pages'` |
| `// Router` | `import { AppRouter } from '@/router'` |
| `// Contexts` / `// Local Contexts` | `import { AuthProvider } from '@/contexts'` |
| `// Controllers` / `// Local Controllers` | `import { MapEventHandler } from './controllers'` |
| `// Hooks` / `// Local Hooks` | `import { useAuth } from '@/hooks'` |
| `// Utils` / `// Local Utils` | `import { parseCoordinates } from '@/utils'` |
| `// Components` / `// Local Components` | `import { CoordinateSearchBar } from './components'` |
| `// Interfaces` / `// Local Interfaces` | `import { Coordinates } from '@/interfaces'` |
| `// Constants` / `// Local Constants` | `import { DEFAULT_MAP_ZOOM } from '@/constants'` |
| `// Theme` | `import { theme } from '@/theme'` |
| `// Styles` / `// Local Styles` | `import { Root } from './MapPage.style'` |

### Example — full file

```tsx
// React
import { useState } from 'react';

// React Router
import { useNavigate } from 'react-router-dom';

// MUI
import { Box, Tooltip, styled } from '@mui/material';

// MUI Icons
import { Logout as LogoutIcon } from '@mui/icons-material';

// Hooks
import { useAuth } from '@/hooks';

// Utils
import { parseCoordinates } from '@/utils';

// Interfaces
import { DrawingTool } from '@/interfaces';

// Constants
import { ROUTES } from '@/constants';

// Local Interfaces
import { DrawingToolbarProps } from './interfaces';

// Local Constants
import { ACTIVE_TOOL_LABELS } from './constants';

// Local Components
import { CoordinateSearchBar, DrawingToolbar, MapView } from './components';

// Local Styles
import { Root, MapWrapper } from './MapPage.style';
```

### MUI import rules

**`styled`, `ThemeProvider`, `createTheme` come from `@mui/material` — not from `@mui/material/styles`.**

```ts
// ✅ Correct — merged into @mui/material
import { Box, Paper, styled, ThemeProvider, createTheme } from '@mui/material';

// ❌ Wrong — separate styles import
import { styled } from '@mui/material/styles';
```

**`CssBaseline` is the only allowed deep import** — it lives under `// MUI CSS`:

```ts
// MUI CSS
import CssBaseline from '@mui/material/CssBaseline';
```

All other MUI imports use the unified barrel:

```ts
// ✅ Correct
import { Button, Paper, Tooltip } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

// ❌ Wrong — deep path imports
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
```

---

## Constants Files with JSX

Constants files that contain JSX (e.g. icon nodes) must use the `.tsx` extension:
```
DrawingToolbar/
└── constants/
    ├── drawingTools.constants.tsx   # ← .tsx because it contains <Icon /> nodes
    └── index.ts
```

---

## TypeScript

- `strict: true` is enabled (includes `noUnusedLocals`, `noUnusedParameters`).
- Never use `import type` — always use regular imports: `import { Foo } from '...'`. Enforced by `@typescript-eslint/consistent-type-imports: ['error', { prefer: 'no-type-imports' }]`.
- Never use `export type` — always use regular exports: `export { Foo } from '...'`. Convention only (no ESLint enforcement), enabled by removing `isolatedModules` from `tsconfig.json`.
- Avoid `any` — use `unknown` and narrow with type guards.
- Use `satisfies` only for inline validation (not as a replacement for styled components).

---

## URL State Sync

All meaningful UI state must be reflected in the URL via search params.
Copying and pasting a URL must restore the user to the same view.

**What belongs in the URL:**
- Whether a modal or panel is open
- Active filters (text search, date ranges, selects)
- Selected values that affect what is displayed

**What does NOT belong in the URL:**
- Transient UI state (hover, scroll position, loading flags)
- In-memory objects that cannot be serialized (e.g. a `File` object)

Every feature that introduces a modal or panel with configurable state must implement a `use<FeatureName>UrlSync` hook that reads and writes all relevant params via `useSearchParams`. Follow the pattern of `useUploadModalUrlSync` and `useBrowseFilesUrlSync`.

---

## Query Param Keys

All URL search param key strings must be defined in `src/constants/queryParams.constants.ts` and accessed via the `QUERY_PARAMS` constant. Never hardcode param key strings inline.

```ts
// ✅ Correct
searchParams.get(QUERY_PARAMS.BROWSE.MODAL);

// ❌ Wrong — hardcoded string
searchParams.get('browseModal');
```

Keys are grouped by feature namespace:

```ts
export const QUERY_PARAMS = {
  MAP:    { LAT: 'lat', LNG: 'lng', ZOOM: 'zoom', TOOL: 'tool' },
  UPLOAD: { MODAL: 'uploadModal', ZONE: 'zone', IMAGE_TYPE: 'imageType', IMAGE_URL: 'imageUrl' },
  BROWSE: { MODAL: 'browseModal', FILTER: 'browseFilter', FROM: 'browseFrom', TO: 'browseTo' },
} as const;
```

When adding a new feature with URL params, add its group to `QUERY_PARAMS` before writing the hook.

---

## Prettier

Prettier is configured with `printWidth: 100` and formats automatically on save via VSCode.  
Run manually: `npm run format`.

Config file: [`.prettierrc`](../.prettierrc)  
VSCode settings: [`.vscode/settings.json`](../.vscode/settings.json)

---

## Package Version Policy

All packages are kept at the **latest stable version**. The current stack:
- `react` / `react-dom` — `19.x`
- `vite` — `7.x`
- `react-leaflet` — `5.x`
- `react-router-dom` — `7.x`
- `@mui/material` — `6.x` (MUI 7 not yet stable)
- `@tanstack/react-query` — `5.x`
- `@typescript-eslint/*` — `8.x`
- `eslint` — `8.x` (ESLint 9/10 requires flat config; `eslint-plugin-react-refresh@0.4.26` is pinned because v0.5 requires ESLint 9+)
