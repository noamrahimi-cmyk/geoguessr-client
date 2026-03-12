# Architecture Overview

## Tech Stack

| Concern | Library |
|---|---|
| UI Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | MUI v6 + Emotion |
| Routing | React Router v6 |
| Server State | TanStack React Query v5 |
| Map | Leaflet + react-leaflet v4 |
| Drawing Tools | leaflet-draw |
| Linting | ESLint 8 (strict) |
| Formatting | Prettier |

---

## Key Architectural Decisions

### 1. URL as Source of Truth for Map State

Map position (`lat`, `lng`, `zoom`) and the active drawing tool are stored in URL search params.

**Why:**
- Makes every map view shareable by copying the URL.
- Browser back/forward navigation works naturally.
- No need for global state management (Redux, Zustand) for map state.

**URL format:**
```
/map?lat=31.7683&lng=35.2137&zoom=8&tool=none
```

**Implementation:** `useMapUrlSync` hook + `parseMapUrlState` / `buildMapUrlParams` utils.

---

### 2. Headless Controller Components

react-leaflet's `useMap()` and `useMapEvents()` hooks can only be called inside a `<MapContainer>`. To keep the map component clean, we extract side-effect logic into small render-null "controller" components:

- `MapEventHandler` — listens to map move/zoom and writes to URL.
- `FlyToController` — reacts to coordinate search results and calls `map.flyTo()`.
- `DrawingControlManager` — bridges URL tool state to leaflet-draw handlers.

This pattern keeps `MapView.tsx` declarative and free of direct Leaflet imperative calls.

---

### 3. Type Isolation (`ComponentName.type.ts`)

Types and interfaces are **never declared inside `.tsx` or `.ts` implementation files**. They are always exported from dedicated `.type.ts` or `.interfaces.ts` files.

- If a type belongs to a single component/hook/util, place it in a co-located `<name>.type.ts` file.
- If a type is shared across multiple components, place it in `src/types/`.

**Example:**
```
UploadModal/
  UploadModal.tsx
  UploadModal.type.ts          ← Zone, ImageType
hooks/
  useImageUpload.ts
  useImageUpload.type.ts       ← UploadStatus, UseImageUploadReturn
utils/
  coordinate.parser.utils.ts
  coordinate.parser.type.ts    ← CoordinateParser
```

---

### 4. Style Isolation (`ComponentName.style.ts`)

All MUI `sx={{}}` style objects are extracted into co-located `.style.ts` files.

**Why:**
- Keeps component files focused on behaviour and structure.
- Styles are independently testable and reviewable.
- Eliminates inline style clutter in JSX.

---

### 4. Mock Authentication

Authentication is simulated with a `setTimeout`-based mock in `AuthContext`. The `AuthProvider` restores sessions from `localStorage` on mount.

**To connect to a real backend:** replace the `mockLogin` function in `AuthContext.tsx` with a real API call. The rest of the auth flow (token storage, context, protected routes) is already production-ready.

---

### 5. Satellite Tiles (No API Key Required)

The map uses ESRI World Imagery tiles:
```
https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}
```
These are publicly available without authentication for standard usage. Labels are optionally overlaid from OpenStreetMap.

---

### 6. React Query

React Query is configured globally but not yet used for fetching. It is in place for when real API integrations begin. The `queryClient` is initialized in `main.tsx` with sensible defaults (5-minute stale time, 1 retry).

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
    │       ├── MapEventHandler ──► writes position back to URL on move
    │       ├── FlyToController ──► responds to coordinate search
    │       └── DrawingControlManager ──► activates leaflet-draw handlers
    │
    └──► DrawingToolbar (reads activeTool, writes activeTool to URL)
    └──► CoordinateSearchBar (raises coordinates → parent sets flyToTarget state)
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
