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

**Example:**
```
36N 668000 3450000
```

| Field | Description |
|---|---|
| Zone number | 1–60 |
| Zone letter | C–X (I and O excluded) |
| Easting | Meters east of the zone's false origin (100,000–999,999) |
| Northing | Meters north of the equator (0–10,000,000) |

Zone letters C–M = southern hemisphere; N–X = northern hemisphere.

---

## Internal Architecture

```
CoordinateSearchBar
    │
    └── parseCoordinates(input)          ← coordinate.parser.utils.ts
            │
            ├── parseGeoCoordinates()    ← coordinate.utils.ts
            ├── parseDmsCoordinates()    ← coordinate.dms.utils.ts
            └── parseUtmCoordinates()    ← coordinate.utm.utils.ts
                    │
                    └── utmToLatLng()    (internal — Bowring inverse, WGS84)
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

---

## How to Add a New Format

1. **Create** `src/utils/coordinate.<format>.utils.ts`.
   Export a single function: `parse<Format>Coordinates(input: string): Coordinates | null`.
   - Return `null` for any input that is not your format (don't throw).
   - Use `isValidLatitude` / `isValidLongitude` from `coordinate.utils.ts` for range validation.
   - Add comments for any non-obvious math or regex.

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

4. **Update the search bar** placeholder/error message in `CoordinateSearchBar.tsx`
   to mention the new format.

5. **Document** the new format in this file.
