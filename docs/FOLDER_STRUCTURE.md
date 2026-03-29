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
│   ├── interfaces/               # Shared TypeScript interfaces (used in 2+ files)
│   │   ├── auth.interfaces.ts
│   │   ├── filters.interfaces.ts  # FiltersPanelFilters
│   │   ├── log.interfaces.ts
│   │   ├── map.interfaces.ts
│   │   ├── result.interfaces.ts
│   │   ├── shape.interfaces.ts    # DrawnShapeUrl, ShapeCoordinate
│   │   └── index.ts              # Barrel export
│   │
│   ├── constants/                # App-wide constants (used in 2+ files)
│   │   ├── map.constants.ts      # Tile URLs, default center/zoom
│   │   ├── routes.constants.ts   # Route path constants (/map, /filters, /login)
│   │   ├── queryParams.constants.ts  # All URL search param key strings
│   │   ├── coordinate.constants.ts   # COORD_TOLERANCE
│   │   ├── filterOptions.constants.ts  # STAR_OPTIONS, IMAGE_TYPE_OPTIONS, ZONE_OPTIONS, MAX_STARS
│   │   └── index.ts              # Barrel export
│   │
│   ├── utils/                    # Pure utility functions
│   │   ├── url.utils.ts          # URL search param helpers
│   │   ├── shape.utils.ts        # parseShapeFromUrl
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
│   ├── services/                 # API service layer
│   │   ├── filters.service.ts    # POST shape + filters to backend (fire-and-forget)
│   │   ├── log.service.ts        # Internal log transport (use useLogger, not directly)
│   │   └── upload.service.ts     # upload + submit (currently mocked)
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
│       ├── FiltersPage/
│       │   ├── FiltersPage.tsx    # /filters route: map + FiltersPanel
│       │   ├── FiltersPage.style.ts
│       │   ├── index.ts
│       │   └── components/
│       │       ├── index.ts
│       │       └── FiltersPanel/
│       │           ├── FiltersPanel.tsx
│       │           ├── FiltersPanel.style.ts
│       │           ├── index.ts
│       │           ├── components/
│       │           │   ├── index.ts
│       │           │   ├── DateRangeFilter/
│       │           │   │   ├── DateRangeFilter.tsx
│       │           │   │   ├── DateRangeFilter.style.ts
│       │           │   │   ├── index.ts
│       │           │   │   └── interfaces/
│       │           │   │       ├── DateRangeFilterProps.ts
│       │           │   │       └── index.ts
│       │           │   ├── MultiSelectFilter/
│       │           │   │   ├── MultiSelectFilter.tsx
│       │           │   │   ├── MultiSelectFilter.style.ts
│       │           │   │   ├── index.ts
│       │           │   │   └── interfaces/
│       │           │   │       ├── MultiSelectFilterProps.ts
│       │           │   │       └── index.ts
│       │           │   └── StarRatingOption/
│       │           │       ├── StarRatingOption.tsx
│       │           │       ├── index.ts
│       │           │       └── interfaces/
│       │           │           ├── StarRatingOptionProps.ts
│       │           │           └── index.ts
│       │           ├── hooks/
│       │           │   ├── useFiltersUrlSync.ts
│       │           │   └── useFiltersUrlSync.type.ts
│       │           └── interfaces/
│       │               ├── FiltersPanelProps.ts
│       │               └── index.ts
│       │
│       └── MapPage/
│           ├── MapPage.tsx        # Page orchestrator
│           ├── MapPage.style.ts   # styled() components for MapPage
│           ├── index.ts
│           ├── constants/         # MapPage-scoped constants
│           │   ├── mapPage.constants.ts   # ACTIVE_TOOL_LABELS
│           │   ├── results.constants.ts   # STAR_COUNT
│           │   └── index.ts
│           ├── hooks/             # Hooks local to MapPage
│           │   ├── useResultsSync.ts
│           │   └── index.ts
│           └── components/        # Components used only in MapPage
│               ├── index.ts       # Barrel: exports all components + local hooks
│               │
│               ├── BrowseFilesModal/
│               │   ├── BrowseFilesModal.tsx
│               │   ├── BrowseFilesModal.style.ts
│               │   ├── BrowseFilesModal.type.ts
│               │   ├── index.ts
│               │   ├── hooks/
│               │   │   ├── useBrowseFilesUrlSync.ts
│               │   │   └── useBrowseFilesUrlSync.type.ts
│               │   └── utils/
│               │       └── assetImages.ts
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
│               │       ├── DrawingToolConfig.ts
│               │       └── index.ts
│               │
│               ├── ResultsDrawer/
│               │   ├── ResultsDrawer.tsx
│               │   ├── ResultsDrawer.style.ts
│               │   ├── index.ts
│               │   └── interfaces/
│               │       ├── ResultsDrawerProps.ts
│               │       └── index.ts
│               │
│               ├── UploadModal/
│               │   ├── UploadModal.tsx
│               │   ├── UploadModal.type.ts            # Zone, ImageType
│               │   ├── index.ts
│               │   ├── components/
│               │   │   ├── DropZone/
│               │   │   │   ├── DropZone.tsx
│               │   │   │   ├── DropZone.style.ts
│               │   │   │   ├── DropZone.type.ts
│               │   │   │   └── index.ts
│               │   │   └── ImageCropper/
│               │   │       ├── ImageCropper.tsx
│               │   │       ├── ImageCropper.style.ts
│               │   │       ├── ImageCropper.type.ts
│               │   │       └── index.ts
│               │   ├── hooks/
│               │   │   ├── useImageUpload.ts
│               │   │   ├── useImageUpload.type.ts     # UploadStatus, UseImageUploadReturn
│               │   │   ├── useUploadModalUrlSync.ts
│               │   │   └── useUploadModalUrlSync.type.ts
│               │   ├── interfaces/
│               │   │   ├── UploadModalProps.ts
│               │   │   └── index.ts
│               │   └── utils/
│               │       └── cropImage.ts
│               │
│               └── MapView/
│                   ├── MapView.tsx
│                   ├── MapView.style.ts
│                   ├── index.ts
│                   ├── interfaces/
│                   │   ├── MapViewProps.ts
│                   │   └── index.ts
│                   ├── hooks/
│                   │   ├── useMapUrlSync.ts
│                   │   ├── useMapUrlSync.type.ts
│                   │   ├── useDrawingControl.ts
│                   │   └── index.ts
│                   └── controllers/         # Headless react-leaflet controllers
│                       ├── DrawingControlManager.tsx
│                       ├── FlyToController.tsx
│                       ├── MapEventHandler.tsx
│                       ├── ResultDetailPopup.tsx
│                       ├── SearchMarker.tsx
│                       ├── ShapeRestoreController.tsx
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
| `src/services/` | Service/API layer used across the app |
| `pages/X/components/` | Component only used in page X |
| `pages/X/hooks/` | Hook only used in page X |
| `pages/X/constants/` | Constants shared across page X's components |
| `pages/X/components/Y/hooks/` | Hook only used in component Y |
| `pages/X/components/Y/interfaces/` | Interface only used in component Y |
| `pages/X/components/Y/constants/` | Constants only used in component Y |
| `pages/X/components/Y/utils/` | Utility only used in component Y |
| `pages/X/components/Y/components/` | Sub-component only used in component Y |
