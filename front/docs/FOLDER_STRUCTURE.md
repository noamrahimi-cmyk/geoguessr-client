# Folder Structure

```
front/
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
│   │   ├── coordinate.utils.ts   # Coordinate parsing & validation
│   │   ├── url.utils.ts          # URL search param helpers
│   │   └── index.ts              # Barrel export
│   │
│   ├── contexts/                 # React Contexts
│   │   ├── AuthContext/
│   │   │   ├── AuthContext.tsx   # Provider + mock auth logic
│   │   │   └── index.ts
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
│       │   ├── Login.style.ts
│       │   └── index.ts
│       │
│       └── MapPage/
│           ├── MapPage.tsx        # Page orchestrator
│           ├── MapPage.style.ts
│           ├── index.ts
│           └── components/        # Components used only in MapPage
│               │
│               ├── CoordinateSearchBar/
│               │   ├── CoordinateSearchBar.tsx
│               │   ├── CoordinateSearchBar.style.ts
│               │   └── index.ts
│               │
│               ├── DrawingToolbar/
│               │   ├── DrawingToolbar.tsx
│               │   ├── DrawingToolbar.style.ts
│               │   └── index.ts
│               │
│               └── MapView/
│                   ├── MapView.tsx          # MapContainer wrapper
│                   ├── MapView.style.ts
│                   ├── index.ts
│                   ├── hooks/               # Hooks local to MapView
│                   │   ├── useMapUrlSync.ts
│                   │   ├── useDrawingControl.ts
│                   │   └── index.ts
│                   └── controllers/         # Headless react-leaflet controllers
│                       ├── MapEventHandler.tsx
│                       ├── FlyToController.tsx
│                       ├── DrawingControlManager.tsx
│                       └── index.ts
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
| `pages/X/components/` | Component only used in page X |
| `pages/X/components/Y/hooks/` | Hook only used in component Y |
| `pages/X/components/Y/utils/` | Utility only used in component Y |
