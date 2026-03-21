# Folder Structure

```
geoguessr-client/
├── .vscode/
│   └── settings.json             # Format on save, rulers, TypeScript SDK
├── docs/                         # Internal documentation (this folder)
├── public/                       # Static assets
├── src/
│   ├── App.tsx                   # Root component — renders AppRouter
│   ├── main.tsx                  # Entry point — providers, CSS imports
│   ├── vite-env.d.ts             # Vite type declarations
│   ├── leaflet.config.ts         # Leaflet default icon fix for Vite
│   │
│   ├── theme/                    # MUI theme configuration
│   │   ├── theme.ts
│   │   └── index.ts
│   │
│   ├── interfaces/               # Shared TypeScript interfaces & types
│   │   ├── auth.interfaces.ts
│   │   ├── map.interfaces.ts
│   │   └── index.ts              # Barrel export
│   │
│   ├── constants/                # App-wide constants
│   │   ├── map.constants.ts      # Tile URLs, default center/zoom
│   │   ├── routes.constants.ts   # Route path constants
│   │   └── index.ts              # Barrel export
│   │
│   ├── utils/                    # Pure utility functions
│   │   ├── url.utils.ts          # URL search param helpers
│   │   ├── index.ts              # Barrel export
│   │   └── coordinate/           # All coordinate utilities
│   │       ├── CoordinateConverter.ts     # Public entry point: parseCoordinates()
│   │       ├── CoordinateParsers.ts       # One function per format (DMS, DDM, Geo, UTM)
│   │       ├── RegexBuilderCoordinates.ts # Fluent regex builder class
│   │       ├── coordinate.format.utils.ts # Formatters: Geo → display string
│   │       ├── index.ts                   # Barrel export
│   │       ├── constants/
│   │       │   ├── coordinate.constants.ts  # PARSERS ordered array
│   │       │   └── index.ts
│   │       └── interfaces/
│   │           └── coordinate.interfaces.ts # CoordinateParseProps interface
│   │
│   ├── contexts/                 # React Contexts
│   │   ├── AuthContext/
│   │   │   ├── auth.context.ts   # Context object only (satisfies react-refresh rule)
│   │   │   ├── AuthContext.tsx   # AuthProvider component + mock auth logic
│   │   │   ├── index.ts
│   │   │   └── interfaces/
│   │   │       ├── AuthProviderProps.ts
│   │   │       └── index.ts
│   │   └── index.ts              # Barrel export
│   │
│   ├── hooks/                    # Global reusable hooks
│   │   ├── useAuth.ts            # Accesses AuthContext safely
│   │   └── index.ts              # Barrel export
│   │
│   ├── components/               # Shared/reusable UI components
│   │   ├── ProtectedRoute/
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── index.ts
│   │   └── index.ts              # Barrel export
│   │
│   ├── router/
│   │   ├── AppRouter.tsx         # Route definitions
│   │   └── index.ts
│   │
│   └── pages/
│       ├── index.ts              # Barrel export for pages
│       │
│       ├── Login/
│       │   ├── Login.tsx
│       │   ├── Login.style.ts    # styled() components for Login
│       │   └── index.ts
│       │
│       └── MapPage/
│           ├── MapPage.tsx        # Page orchestrator
│           ├── MapPage.style.ts   # styled() components for MapPage
│           ├── index.ts
│           ├── constants/         # MapPage-specific constants
│           │   ├── mapPage.constants.ts
│           │   └── index.ts
│           └── components/        # Components used only in MapPage
│               ├── index.ts       # Barrel: exports all components + useMapUrlSync
│               │
│               ├── CoordinateSearchBar/
│               │   ├── CoordinateSearchBar.tsx
│               │   ├── CoordinateSearchBar.style.ts
│               │   ├── index.ts
│               │   └── interfaces/
│               │       ├── CoordinateSearchBarProps.ts
│               │       └── index.ts
│               │
│               ├── DrawingToolbar/
│               │   ├── DrawingToolbar.tsx
│               │   ├── DrawingToolbar.style.ts
│               │   ├── index.ts
│               │   ├── constants/
│               │   │   ├── drawingTools.constants.tsx  # .tsx — contains JSX icon nodes
│               │   │   └── index.ts
│               │   └── interfaces/
│               │       ├── DrawingToolbarProps.ts
│               │       ├── DrawingToolConfig.ts        # includes icon: ReactNode field
│               │       └── index.ts
│               │
│               └── MapView/
│                   ├── MapView.tsx
│                   ├── MapView.style.ts
│                   ├── index.ts
│                   ├── interfaces/
│                   │   ├── MapViewProps.ts
│                   │   └── index.ts
│                   ├── hooks/               # Hooks local to MapView
│                   │   ├── useMapUrlSync.ts
│                   │   ├── useDrawingControl.ts
│                   │   └── index.ts
│                   └── controllers/         # Headless react-leaflet controllers
│                       ├── DrawingControlManager.tsx
│                       ├── FlyToController.tsx
│                       ├── MapEventHandler.tsx
│                       ├── index.ts
│                       ├── interfaces/      # Shared controller prop interfaces
│                       │   ├── DrawingControlManagerProps.ts
│                       │   ├── FlyToControllerProps.ts
│                       │   ├── MapEventHandlerProps.ts
│                       │   ├── SearchMarkerProps.ts
│                       │   └── index.ts
│                       └── SearchMarker/    # Marker + popup for search results
│                           ├── SearchMarker.tsx
│                           ├── index.ts
│                           ├── constants/
│                           │   ├── searchMarker.constants.ts  # COPY_COORDINATES config
│                           │   └── index.ts
│                           ├── interfaces/
│                           │   ├── SearchMarkerProps.ts
│                           │   └── index.ts
│                           └── components/
│                               ├── index.ts
│                               └── CopyCoordinatesComponent/
│                                   ├── CopyCoordinatesComponent.tsx
│                                   ├── index.ts
│                                   ├── constants/
│                                   │   ├── copyCoordinates.constants.ts  # COPY_FEEDBACK_DURATION
│                                   │   └── index.ts
│                                   └── interfaces/
│                                       └── CopyCoordinatesComponentProps.ts
│
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── .eslintrc.cjs
├── .prettierrc
└── .prettierignore
```

## Rules for Placement

| Location | When to use |
|---|---|
| `src/components/` | Component used in **2+ pages** |
| `src/hooks/` | Hook used in **2+ components/pages** |
| `src/utils/` | Utility used in **2+ files** |
| `src/interfaces/` | Interface used in **2+ files** |
| `src/constants/` | Constant used in **2+ files** |
| `pages/X/components/` | Component only used in page X |
| `pages/X/components/Y/hooks/` | Hook only used in component Y |
| `pages/X/components/Y/interfaces/` | Interface only used in component Y |
| `pages/X/components/Y/constants/` | Constants only used in component Y |
