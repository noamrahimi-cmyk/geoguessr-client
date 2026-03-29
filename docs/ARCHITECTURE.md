# Architecture Overview

## Tech Stack

| Concern        | Library                        |
| -------------- | ------------------------------ |
| UI Framework   | React 19 + TypeScript 5        |
| Build Tool     | Vite 7                         |
| Styling        | MUI v6 + Emotion               |
| Routing        | React Router v7                |
| Server State   | TanStack React Query v5        |
| Map            | Leaflet 1.9 + react-leaflet v5 |
| Drawing Tools  | leaflet-draw                   |
| React Compiler | babel-plugin-react-compiler    |
| Linting        | ESLint 8 (strict)              |
| Formatting     | Prettier                       |

---

## Key Architectural Decisions

### 1. URL as Source of Truth for Map State

Map position (`lat`, `lng`, `zoom`), the active drawing tool, the drawn shape, and all filter state are stored in URL search params.

**Why:**

- Makes every map view shareable by copying the URL.
- Browser back/forward navigation works naturally.
- No need for global state management (Redux, Zustand) for map state.

**Map page URL:**

```
/map?lat=31.7683&lng=35.2137&zoom=8&tool=polygon
```

**Filters page URL (after drawing a shape):**

```
/filters?lat=31.7683&lng=35.2137&zoom=8&tool=none
         &shape={"shapeType":"circle","coordinates":[{"lat":31.77,"lng":35.21}],"circleRadius":5000}
         &filterStarCount=0,1,2,3
         &filterImageType=Type+A,Type+B
         &filterZone=A,B,C,D
         &filterImageDateFrom=2024-01-01
```

**Shape param:** `shape` — JSON-encoded `DrawnShapeUrl` object. Lives on the `/filters` route.
**Filter params:** always explicitly written when navigating to `/filters`. Multi-select params are always present — an empty string (`''`) means the user deselected all options; `null` (absent) is treated as all-selected and only occurs on direct URL navigation.

**Implementation:**
- Map position → `useMapUrlSync` + `parseMapUrlState` / `buildMapUrlParams`
- Shape → `parseShapeFromUrl` (reads from URL; written atomically by `MapPage.handleShapeCreated`)
- Filters → `useFiltersUrlSync` (reads/writes individual filter params on `/filters` route)

---

### 2. Headless Controller Components

react-leaflet's `useMap()` and `useMapEvents()` hooks can only be called inside a `<MapContainer>`. To keep the map component clean, we extract side-effect logic into controller components in the `controllers/` folder:

- `MapEventHandler` — render-null; listens to map move/zoom and writes to URL.
- `FlyToController` — render-null; reacts to coordinate search results and calls `map.flyTo()`.
- `DrawingControlManager` — render-null; bridges URL tool state to leaflet-draw handlers; fires `onDrawComplete(shape)` with the serialisable shape data when drawing finishes.
- `ShapeRestoreController` — render-null; reads `shape` from URL and (re)draws the Leaflet layer whenever the URL changes. Single source of truth for shape rendering — replaces/clears the layer automatically.
- `SearchMarker` — renders a Leaflet `<Marker>` + `<Popup>` at the search result location; must be inside `<MapContainer>` but does render visible UI.

This pattern keeps `MapView.tsx` declarative and free of direct Leaflet imperative calls.

---

### 3. Interfaces vs Types

**Interfaces** and **types** serve different purposes and are stored separately.

**Interfaces** describe object shapes (props, return values, API responses). They live in dedicated `interfaces/` folders:

```
ComponentName/
└── interfaces/
    ├── ComponentNameProps.ts    # Props interface
    └── index.ts                 # Barrel export
```

Shared interfaces (used in 2+ files) go in `src/interfaces/`.

**Types** are type aliases — unions, mapped types, utility types. They live in co-located `.type.ts` files next to the file that owns them:

```
UploadModal/
  UploadModal.type.ts          ← Zone, ImageType (union types)
hooks/
  useImageUpload.type.ts       ← UploadStatus, UseImageUploadReturn
utils/
  coordinate.parser.type.ts    ← CoordinateParser
```

**Rule of thumb:** if it uses the `interface` keyword → `interfaces/` folder. If it uses the `type` keyword → `.type.ts` file.

---

### 4. Style Isolation (`ComponentName.style.ts`)

All MUI `sx={{}}` style objects are extracted into co-located `.style.ts` files.

**Why:**

- Keeps component files focused on behaviour and structure.
- Styles are independently testable and reviewable.
- Eliminates inline style clutter in JSX.

---

### 5. Mock Authentication

Authentication is simulated with a `setTimeout`-based mock in `AuthContext`. The `AuthProvider` restores sessions from `localStorage` on mount.

**To connect to a real backend:** replace the `mockLogin` function in `AuthContext.tsx` with a real API call. The rest of the auth flow (token storage, context, protected routes) is already production-ready.

---

### 6. Satellite Tiles (No API Key Required)

The map uses ESRI World Imagery tiles:

```
https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}
```

These are publicly available without authentication for standard usage. Labels are optionally overlaid from OpenStreetMap.

---

### 7. React Compiler

The project uses `babel-plugin-react-compiler` (React Forget), integrated via `@vitejs/plugin-react`'s Babel pipeline in [vite.config.ts](../vite.config.ts):

```ts
plugins: [react({ babel: { plugins: ['babel-plugin-react-compiler'] } })];
```

The compiler automatically memoizes components, functions, and values at build time — making manual `useCallback` and `useMemo` calls unnecessary. As a result, neither hook is used anywhere in the codebase. Plain functions and variables are written instead, and the compiler applies the equivalent optimizations automatically.

---

### 8. Centralized Logging

All user-facing events go through `useLogger` (from `@/hooks`), which automatically injects the authenticated user and delegates to the internal `sendLog` transport. Do not call `sendLog` from application code.

**Usage:**

```ts
const { log } = useLogger();

// Single-stage events
log('search', inputValue);
log('copy', coordinateString);

// Multi-stage events — always log both sending and received
log('upload', JSON.stringify({ fileName, sizeKB }), 'sending');
log('upload', JSON.stringify({ url }), 'received');
```

`useLogger` falls back to an anonymous user object when no session is active — user data is never `null` in the log body.

**Log body sent to the endpoint (JSON):**

```json
{
  "user": { "id": "1", "username": "noam", "email": "noam@...", "role": "admin" },
  "eventType": "upload",
  "payload": "{\"fileName\":\"photo.jpg\",\"sizeKB\":\"142.3 KB\"}",
  "stage": "sending",
  "metadata": {
    "timestamp": "2026-03-21T10:00:00.000Z",
    "url": "http://localhost:3000/map?lat=31.77&lng=35.21&zoom=8&tool=none"
  }
}
```

`stage` is omitted for single-stage events (`search`, `copy`).

**Endpoint** is configured via `VITE_LOGS_ENDPOINT` in `.env`. See `.env.example` for the template.

**Current event types** (`LogEventType` in `src/interfaces/log.interfaces.ts`):

| Type | Stage | Fired when |
|---|---|---|
| `search` | — | User submits the coordinate search bar |
| `copy` | — | User clicks the copy button on a coordinate row in the search marker popup |
| `upload` | `sending` / `received` | File is sent to / received from the upload API |
| `submit` | `sending` / `received` | Processed image is submitted to / results received from the submit API |

**To add a new event type:** extend the `LogEventType` union in `src/interfaces/log.interfaces.ts`, then call `log('<newType>', payload)` (and optionally a `stage`) at the relevant call site.

---

### 9. Shape & Filters Feature

#### Flow

1. User draws a circle or polygon on `/map`. `DrawingControlManager` extracts the serialisable shape data and fires `onDrawComplete(shape)`.
2. `MapPage.handleShapeCreated` builds a single `/filters?...` URL containing: current `lat`/`lng`/`zoom`, `tool=none`, the JSON-encoded shape, and all filter defaults (multi-selects written explicitly).
3. `navigate('/filters?...')` is a single atomic operation — no `setSearchParams` race condition, no dropped updates.
4. `/filters` renders `FiltersPage`: the map (with `ShapeRestoreController` drawing the shape from URL) + `FiltersPanel` on the right.
5. **Cancel** in `FiltersPanel` navigates back to `/map?lat=...&lng=...&zoom=...&tool=none` — removes shape and all filters.

Only one shape exists at a time — drawing a new shape overwrites the URL, and `ShapeRestoreController` clears the old Leaflet layer before rendering the new one.

**`DrawnShapeUrl` structure** (`src/interfaces/shape.interfaces.ts`):

```json
{
  "shapeType": "circle",
  "coordinates": [{ "lat": 31.77, "lng": 35.21 }],
  "circleRadius": 5000
}
```

For polygons, `circleRadius` is omitted and `coordinates` contains all polygon vertices.

#### Filters Panel

`FiltersPanel` lives in `FiltersPage/components/FiltersPanel/` and is always visible on the `/filters` route.

**Filters and their URL params:**

| Filter | URL param | Written on nav |
|---|---|---|
| Star Count | `filterStarCount` | `0,1,2,3` |
| Image Type | `filterImageType` | `Type A,Type B` |
| Zone | `filterZone` | `A,B,C,D` |
| Image Date From | `filterImageDateFrom` | absent |
| Image Date To | `filterImageDateTo` | absent |
| Add Date From | `filterAddDateFrom` | absent |
| Add Date To | `filterAddDateTo` | absent |

Multi-select params are **always written** (never deleted). An empty string (`''`) means the user explicitly deselected all. A `null` (absent) is treated as all-selected and only occurs on direct URL navigation.

**Send button** is disabled when any multi-select filter has zero options selected. Send fires `filtersService.send(shape, filters)` — a fire-and-forget POST to `VITE_FILTERS_ENDPOINT`.

**Clear All button** resets multi-selects to defaults (writes full comma-separated values) and removes date params.

#### Relevant files

| File | Purpose |
|---|---|
| `src/interfaces/shape.interfaces.ts` | `DrawnShapeUrl`, `ShapeCoordinate` |
| `src/interfaces/filters.interfaces.ts` | `FiltersPanelFilters` |
| `src/constants/filterOptions.constants.ts` | `STAR_OPTIONS`, `IMAGE_TYPE_OPTIONS`, `ZONE_OPTIONS`, `MAX_STARS` |
| `src/utils/shape.utils.ts` | `parseShapeFromUrl` |
| `MapView/hooks/useDrawingControl.ts` | Extract shape from Leaflet event |
| `MapView/controllers/ShapeRestoreController.tsx` | Render shape from URL on the map |
| `FiltersPage/FiltersPage.tsx` | `/filters` route — map + FiltersPanel |
| `FiltersPage/components/FiltersPanel/hooks/useFiltersUrlSync.ts` | Read/write all filter URL params |
| `FiltersPage/components/FiltersPanel/components/MultiSelectFilter/` | Reusable accordion multi-select |
| `FiltersPage/components/FiltersPanel/components/DateRangeFilter/` | Accordion date-range picker |
| `FiltersPage/components/FiltersPanel/components/StarRatingOption/` | Star rating display for star count options |
| `src/services/filters.service.ts` | POST shape + filters to backend |

---

### 10. React Query

React Query is configured globally. The `queryClient` is initialized in `main.tsx` with sensible defaults (5-minute stale time, 1 retry).

`useMutation` is currently used in `useImageUpload` to wrap the upload and submit service calls, giving automatic loading state and error handling. `useQuery` is not yet used — it is in place for when real read API integrations begin.

---

## Data Flow

```
URL params
    │
    ▼
useMapUrlSync (reads + writes URL)
    │
    ├──► MapView (initializes MapContainer with URL state)
    │       │
    │       ├── MapEventHandler       ──► writes position back to URL on move
    │       ├── FlyToController       ──► responds to coordinate search
    │       ├── DrawingControlManager ──► activates leaflet-draw handlers
    │       │       └── onDrawComplete(shape) ──► MapPage.saveShape → URL
    │       ├── ShapeRestoreController ──► reads shape from URL, renders Leaflet layer
    │       ├── SearchMarker          ──► places marker on coordinate search
    │       └── ResultDetailPopup     ──► popup for selected result item
    │
    ├──► DrawingToolbar (reads activeTool, writes activeTool to URL)
    ├──► CoordinateSearchBar (raises coordinates → parent sets searchTarget state)
    ├──► UploadModal → useImageUpload → uploadService → openDrawer (URL + state)
    ├──► ResultsDrawer (reads results state, raises onItemClick → MapPage flies map)
    └──► DrawingControlManager ──► onDrawComplete(shape)
             └──► MapPage.handleShapeCreated ──► navigate('/filters?lat=...&shape=...&filterZone=...&...')

/filters route
    │
    ▼
FiltersPage (reads shape + mapState from URL)
    ├── MapView (ShapeRestoreController renders shape from URL)
    └── FiltersPanel
             ├── useFiltersUrlSync ──► reads/writes filter params
             ├── Cancel ──────────────► navigate('/map?lat=...&lng=...&zoom=...&tool=none')
             └── Send ────────────────► filtersService.send(shape, filters)
```

---

## Authentication Flow

```
App start
    │
    ▼
AuthProvider (reads localStorage)
    │
    ├── token found ──► isAuthenticated = true ──► access /map
    └── no token ────► isAuthenticated = false ──► redirect to /login
                                                        │
                                                        ▼
                                                   Login page
                                                        │
                                                  mockLogin()
                                                        │
                                                   save to localStorage
                                                        │
                                                   navigate to /map
```
