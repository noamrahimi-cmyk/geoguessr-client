# Coordinate Formats

## Supported Formats

The coordinate search bar accepts three input formats. All are automatically detected and
converted internally to decimal latitude/longitude (the format used everywhere else in the system).

---

### 1. Geo — Decimal Degrees

The standard format. Latitude and longitude as signed decimal numbers.

| Field | Range |
|---|---|
| Latitude | −90 to +90 |
| Longitude | −180 to +180 |

**Examples:**
```
31.252973, 34.791462
32.0853 34.7818
lat: 31.25, lng: 34.79
```

Separator between lat and lng may be a comma, space, or semicolon.

---

### 2. DMS — Degrees, Minutes, Seconds

Geographic coordinates expressed in degrees (°), minutes ('), and seconds (").
Hemisphere is indicated by a letter suffix: **N/S** for latitude, **E/W** for longitude.

**Example:**
```
31°15'10.7"N 34°47'29.3"E
```

**Rules:**
- Degrees: integer, 0–90 for latitude, 0–180 for longitude
- Minutes: integer, 0–59
- Seconds: decimal, 0–59.999…
- Hemisphere: N, S, E, W (upper or lowercase)
- Lat and lng separated by a space or comma
- The `"` (seconds mark) is optional

---

### 3. UTM — Universal Transverse Mercator

A projected coordinate system that divides the world into 60 north-south zones.

**Format:** `<zone number><zone letter> <easting> <northing>`

An optional space between the zone number and letter is also accepted: `36 N 500000 3477000`.

**Example:**
```
36N 668000 3450000
36 N 668000 3450000
```

| Field | Description |
|---|---|
| Zone number | 1–60 |
| Zone letter | C–X (I and O excluded) |
| Easting | Meters east of the zone's false origin (100,000–999,999) |
| Northing | Meters north of the equator (0–10,000,000) |

Zone letters C–M = southern hemisphere; N–X = northern hemisphere.

Coordinates outside the valid UTM latitude range (−80° to 84°) are not supported.

---

## Coordinate Formatting (Display)

In addition to parsing (input → Geo), the system also supports formatting (Geo → display string).
These functions are used by the search result marker popup.

| Function | Output example |
|---|---|
| `formatCoordinates(coords, precision?)` | `31.252973, 34.791462` |
| `formatDmsCoordinates(coords)` | `31°15'10.7"N 34°47'29.26"E` |
| `formatUtmCoordinates(coords)` | `36R 668890 3451234` |

`formatUtmCoordinates` returns `null` for latitudes outside the UTM valid range.

---

## Internal Architecture

```
CoordinateSearchBar
    │
    └── parseCoordinates(input)               ← coordinate.parser.utils.ts
            │                                   (Strategy pattern coordinator)
            ├── parseGeoCoordinates()          ← coordinate.utils.ts
            ├── parseDmsCoordinates()          ← coordinate.dms.utils.ts
            └── parseUtmCoordinates()          ← coordinate.utm.utils.ts
                    │                            (uses proj4 for WGS84 ↔ UTM)
                    └── proj4(utmProj, WGS84, [easting, northing])

SearchMarker (popup)
    │
    ├── formatCoordinates()                    ← coordinate.utils.ts
    ├── formatDmsCoordinates()                 ← coordinate.format.utils.ts
    └── formatUtmCoordinates()                 ← coordinate.format.utils.ts
            │
            └── proj4(WGS84, utmProj, [lng, lat])
```

`parseCoordinates` is the **public entry point** exported from `@/utils`. It implements the
**Strategy pattern**: it holds an ordered list of `CoordinateParser` functions and returns the
first non-null result.

All parsers normalise their output to `{ lat: number; lng: number }` (the shared `Coordinates`
interface), so nothing else in the system needs to know which format was used.

### Validation

- `isValidLatitude` and `isValidLongitude` (from `coordinate.utils.ts`) are shared by all parsers
  and are the single source of truth for range checks.
- Each parser returns `null` for any input that does not match its format — invalid formats simply
  fall through to the next parser.

### proj4 Usage

`proj4` handles all UTM ↔ WGS84 projection math (both directions).
Projection string format: `+proj=utm +zone=<N> [+south] +datum=WGS84 +units=m +no_defs`

proj4 coordinate order for geographic projections is `[x, y]` = `[longitude, latitude]`.

---

## Search Marker

When the user searches for any valid coordinate, the map:
1. **Flies** smoothly to the location (`FlyToController`)
2. **Places a marker** at the exact location (`SearchMarker`)
3. **Clicking the marker** opens a popup showing the coordinates in all three formats,
   each with a copy-to-clipboard button

A new search replaces the previous marker. The marker is stored in `MapPage` component state
(`searchTarget: Coordinates | null`) and is not persisted to the URL.

---

## How to Add a New Format

1. **Create** `src/utils/coordinate.<format>.utils.ts`.
   Export a single function: `parse<Format>Coordinates(input: string): Coordinates | null`.
   - Return `null` for any input that is not your format (never throw).
   - Use `isValidLatitude` / `isValidLongitude` from `coordinate.utils.ts` for range validation.
   - Add a JSDoc comment with accepted format examples.

2. **Register** the parser in `src/utils/coordinate.parser.utils.ts`:
   ```ts
   import { parseMyFormatCoordinates } from './coordinate.myformat.utils';

   const PARSERS: CoordinateParser[] = [
     parseGeoCoordinates,
     parseDmsCoordinates,
     parseUtmCoordinates,
     parseMyFormatCoordinates, // ← add here
   ];
   ```

3. **Export** from `src/utils/index.ts`:
   ```ts
   export { parseMyFormatCoordinates } from './coordinate.myformat.utils';
   ```

4. **(Optional) Create a formatter** in `coordinate.format.utils.ts`:
   Export `formatMyFormatCoordinates(coords: Coordinates): string | null`.
   Add it to `SearchMarker.tsx` to display the format in the copy popup.

5. **Update the search bar** placeholder/error message in `CoordinateSearchBar.tsx`
   to mention the new format.

6. **Write tests** in `src/utils/__tests__/coordinate.<format>.utils.test.ts`.

7. **Document** the new format in this file.

---

## Tests

Unit tests for all coordinate utilities live in `src/utils/__tests__/`.

| Test file | Covers |
|---|---|
| `coordinate.utils.test.ts` | `parseGeoCoordinates`, validators, `formatCoordinates` |
| `coordinate.dms.utils.test.ts` | `parseDmsCoordinates` — all hemispheres, edge cases |
| `coordinate.utm.utils.test.ts` | `parseUtmCoordinates`, `getUtmZoneLetter`, `getUtmZoneNumber` |
| `coordinate.parser.utils.test.ts` | `parseCoordinates` — auto-detection, fallthrough |
| `coordinate.format.utils.test.ts` | `formatDmsCoordinates`, `formatUtmCoordinates` — round-trips |

Run with: `npm test`
