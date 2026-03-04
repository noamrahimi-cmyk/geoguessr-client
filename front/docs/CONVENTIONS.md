# Conventions & Standards

## Naming Conventions

| Item | Convention | Example |
|---|---|---|
| React components | PascalCase | `DrawingToolbar` |
| Hooks | camelCase prefixed `use` | `useMapUrlSync` |
| Utilities | camelCase | `parseCoordinates` |
| Constants | SCREAMING_SNAKE_CASE | `DEFAULT_MAP_ZOOM` |
| TypeScript interfaces | PascalCase + `I` suffix (optional) | `MapUrlState`, `AuthContextValue` |
| TypeScript types | PascalCase | `DrawingTool` |
| Style files | `ComponentName.style.ts` | `Login.style.ts` |
| Barrel files | `index.ts` | `src/hooks/index.ts` |

---

## File Conventions

### Components
Every component folder contains:
```
ComponentName/
├── ComponentName.tsx       # Component implementation
├── ComponentName.style.ts  # All sx={{}} style objects
└── index.ts                # Re-exports the component
```

### Styles
- All MUI `sx={{}}` values are defined in `ComponentName.style.ts`.
- Style objects use `satisfies SxProps<Theme>` for type safety without losing type inference.
- Dynamic styles (based on props) are expressed as functions: `toolButton: (isActive: boolean): SxProps<Theme> => ({...})`.

### Barrel Files
Every folder that exports code must have an `index.ts` re-exporting its public API:
```ts
// Good
export { DrawingToolbar } from './DrawingToolbar';

// Bad — importing from deep paths
import { DrawingToolbar } from './components/DrawingToolbar/DrawingToolbar';
```

---

## ESLint Rules (Strict)

| Rule | Level |
|---|---|
| `@typescript-eslint/no-unused-vars` | error |
| `@typescript-eslint/no-empty-function` | error |
| `@typescript-eslint/no-explicit-any` | warn |
| `unused-imports/no-unused-imports` | error |
| `react-hooks/rules-of-hooks` | error |
| `react-hooks/exhaustive-deps` | warn |
| `no-console` (except warn/error) | warn |
| `prefer-const` | error |
| `eqeqeq` | error |

---

## React Patterns

### useMemo / useCallback
- Wrap stable callback props in `useCallback` to prevent unnecessary re-renders.
- Wrap expensive derived values in `useMemo`.
- Do **not** over-memoize — only where there is a measurable performance concern.

### Contexts
- One context per domain (Auth, potentially Map settings later).
- Context values are memoized with `useMemo` to prevent cascading re-renders.
- Consuming hooks (e.g. `useAuth`) throw a clear error if used outside the provider.

### React Query
- Use `useQuery` for standard data fetching.
- Use `useInfiniteQuery` for paginated / infinite-scroll data.
- Query keys follow the pattern: `['resource', { filters }]`.
- Mock data is returned from query functions until the backend is connected.

---

## URL State

Map-related state that must survive a page refresh or be shareable is stored in URL search params:

```
/map?lat=31.7683&lng=35.2137&zoom=8&tool=none
```

Helpers:
- `parseMapUrlState(searchParams)` — safe parsing with fallbacks.
- `buildMapUrlParams(existing, updates)` — merges updates without losing other params.
- `useMapUrlSync()` — the canonical hook for reading/writing map URL state.

---

## Import Order (enforced by eslint-plugin-import)

1. Builtin Node modules
2. External packages
3. Internal aliases (`@/...`)
4. Parent imports (`../`)
5. Sibling imports (`./`)
6. Type imports

---

## TypeScript

- `strict: true` is enabled.
- Prefer `type` imports for type-only imports (`import type { Foo } from ...`).
- Avoid `any` — use `unknown` and narrow with type guards.
- Prefer interfaces for object shapes, types for unions/primitives.
- Use `satisfies` operator for style objects to retain inference while enforcing structure.

---

## Git Workflow (Assumptions)

- Feature branches: `feature/description`
- Bug fixes: `fix/description`
- Commits: imperative mood — "Add coordinate search bar", not "Added..."
- No direct commits to `main`.
