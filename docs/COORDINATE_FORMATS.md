# Coordinate Formats

## Supported Formats

The coordinate search bar accepts four input formats. All are automatically detected and
converted internally to decimal latitude/longitude (the format used everywhere else in the system).

---

### 1. Geo — Decimal Degrees

The standard format. Longitude and latitude as signed decimal numbers, separated by a comma or
whitespace. The **first value is longitude, the second is latitude**.

| Field     | Range        |
| --------- | ------------ |
| Longitude | −180 to +180 |
| Latitude  | −90 to +90   |

**Examples:**

```
34.791462, 31.252973
34.7818 32.0853
```

Separator between lng and lat may be a comma or whitespace.

---

### 2. Decimal Minutes

Geographic coordinates expressed in degrees (°) and decimal minutes ('), with a hemisphere suffix.

**Example:**

```
32°15.178' N, 34°47.118' E
32°15.178'N 34°47.118'E
```

**Rules:**

- Degrees: integer
- Minutes: decimal
- Hemisphere: N/S for latitude, E/W for longitude (upper or lowercase)
- Lat and lng separated by a space or comma
- The `'` (minutes mark) is optional

---

### 3. DMS — Degrees, Minutes, Seconds

Geographic coordinates expressed in degrees (°), minutes ('), and seconds (").
Hemisphere is indicated by a letter suffix: **N/S** for latitude, **E/W** for longitude.

**Example:**

```
31°15'10.7"N 34°47'29.3"E
```

**Rules:**

- Degrees: integer, 1–3 digits
- Minutes: integer, 1–2 digits
- Seconds: decimal
- Hemisphere: N, S, E, W (upper or lowercase)
- Lat and lng separated by a space or comma
- The `"` (seconds mark) is optional

---

### 4. UTM — Universal Transverse Mercator

A projected coordinate system that divides the world into 60 north-south zones.

**Format:** `<zone number><zone letter> <easting> <northing>`

An optional space between the zone number and letter is also accepted: `36 N 500000 3477000`.

**Example:**

```
36N 668000 3450000
36 N 668000 3450000
```

| Field       | Description                            |
| ----------- | -------------------------------------- |
| Zone number | 1–60                                   |
| Zone letter | C–X (I and O excluded)                 |
| Easting     | Meters east of the zone's false origin |
| Northing    | Meters north of the equator            |

Zone letters C–M = southern hemisphere; N–X = northern hemisphere.

Coordinates outside the valid UTM latitude range (−80° to 84°) are not supported.

---

## Coordinate Formatting (Display)

In addition to parsing (input → Geo), the system also supports formatting (Geo → display string).
These functions are used by the search result marker popup.

| Function | Output example |
| -------- | -------------- |
| `geoCoordinatesToGeoString(coords, precision?)` | `34.791462 31.252973` |
| `geoCoordinatesToDmsString(coords, precision?)` | `31°15'10.7"N 34°47'29.26"E` |
| `geoCoordinatesToUtmString(coords)` | `36R 668890 3451234` |

`geoCoordinatesToUtmString` returns `null` for latitudes outside the UTM valid range.

---

## Internal Architecture

```
CoordinateSearchBar
    │
    └── parseCoordinates(input)                   ← CoordinateConverter.ts
            │                                       (PARSERS array, first-match wins)
            ├── dmsStringToGeoCoordinates()        ← CoordinateParsers.ts  (DMS)
            ├── ddmStringToGeoCoordinates()        ← CoordinateParsers.ts  (DDM)
            ├── geoStringToGeoCoordinates()        ← CoordinateParsers.ts  (Geo decimal)
            └── utmStringToGeoCoordinates()        ← CoordinateParsers.ts  (uses `utm` library)

        Each parser builds its own detection + extraction regex via:
            └── RegexBuilderCoordinates            ← RegexBuilderCoordinates.ts  (fluent builder)

SearchMarker (popup)
    │
    └── CopyCoordinatesComponent (one row per format)
            │
            ├── geoCoordinatesToDmsString()        ← coordinate.format.utils.ts
            ├── geoCoordinatesToGeoString()        ← coordinate.format.utils.ts
            └── geoCoordinatesToUtmString()        ← coordinate.format.utils.ts
                    │
                    └── fromLatLon(lat, lng)       ← `utm` library
```

`parseCoordinates` is the **public entry point** exported from `@/utils`.

All parsers normalise their output to `{ lat: number; lng: number }` (the shared `Coordinates`
interface), so nothing else in the system needs to know which format was used.

### Parser ordering

DMS is tried before Decimal-Minutes because both start with a degree symbol. The most specific
format is always tested first to avoid false matches. UTM is tried last since its numeric pattern
is the least specific.

The order is defined in `coordinate/constants/coordinate.constants.ts` as the `PARSERS` array.

### RegexBuilderCoordinates

`RegexBuilderCoordinates` (in `RegexBuilderCoordinates.ts`) provides a fluent API for constructing
coordinate-matching regular expressions. Each method that represents a data field (numbers,
hemisphere letters) wraps its pattern in a **capture group** so parsers can extract values by
index. Structural methods (degree symbols, separators) are non-capturing. All built regexes are
anchored (`^…$`) and case-insensitive.

### Validation

Each parser performs its own range validation using a private `isValidLatitudeAndLongitude` helper
defined in `CoordinateParsers.ts`. Each parser returns `null` for any input that does not match
its format or fails the range check.

### `utm` Library

`utm` handles all UTM ↔ WGS84 projection math (both directions).

- **Parsing:** `toLatLon(easting, northing, zoneNum, zoneLetter)` → `{ latitude, longitude }`
- **Formatting:** `fromLatLon(lat, lng)` → `{ easting, northing, zoneNum, zoneLetter }`

---

## Search Marker

When the user searches for any valid coordinate, the map:

1. **Flies** smoothly to the location (`FlyToController`)
2. **Places a marker** at the exact location (`SearchMarker`)
3. **Clicking the marker** opens a popup showing the coordinates in DMS, Geo, and UTM formats,
   each with a copy-to-clipboard button (`CopyCoordinatesComponent`)

A new search replaces the previous marker. The marker is stored in `MapPage` component state
(`searchTarget: Coordinates | null`) and is not persisted to the URL.

The list of displayed formats and their formatter functions is configured in
`SearchMarker/constants/searchMarker.constants.ts` as the `COPY_COORDINATES` array — making it
easy to add or reorder formats without touching the component itself.

---

## How to Add a New Format

1. **Add a parser function** to `src/utils/coordinate/CoordinateParsers.ts`:
   - Build the detection+extraction regex via `new RegexBuilderCoordinates()`.
   - Return `Coordinates | null` (`null` means format not matched — never throw).
   - Use the local `isValidLatitudeAndLongitude` for range validation.
   - Name the function `<format>StringToGeoCoordinates` (e.g. `ddmStringToGeoCoordinates`).

2. **Register** the parser in `src/utils/coordinate/constants/coordinate.constants.ts`:

   ```ts
   import { myFormatStringToGeoCoordinates } from '../CoordinateParsers';

   export const PARSERS: CoordinateParseProps[] = [
     dmsStringToGeoCoordinates,   // DMS (must come before DDM)
     ddmStringToGeoCoordinates,   // DDM
     geoStringToGeoCoordinates,   // Geo decimal
     myFormatStringToGeoCoordinates, // ← add here (most-specific first)
     utmStringToGeoCoordinates,   // UTM
   ];
   ```

3. **(Optional) Create a formatter** in `src/utils/coordinate/coordinate.format.utils.ts`:
   Export `geoCoordinatesToMyFormatString(coords: Coordinates): string | null`.

4. **Register the formatter** in `SearchMarker/constants/searchMarker.constants.ts`:

   ```ts
   import { geoCoordinatesToMyFormatString } from '@/utils';

   export const COPY_COORDINATES = [
     { labelText: 'DMS', valueFunc: geoCoordinatesToDmsString },
     { labelText: 'Geo', valueFunc: geoCoordinatesToGeoString },
     { labelText: 'UTM', valueFunc: geoCoordinatesToUtmString },
     { labelText: 'MyFormat', valueFunc: geoCoordinatesToMyFormatString }, // ← add here
   ];
   ```

5. **Update the search bar** placeholder/error message in `CoordinateSearchBar.tsx`
   to mention the new format.

6. **Document** the new format in this file.

---

## Tests

Unit tests for all coordinate utilities live in `src/utils/__tests__/`.

| Test file                         | Covers                                                             |
| --------------------------------- | ------------------------------------------------------------------ |
| `RegexBuilder.test.ts`            | Builder methods, capture groups, flags                             |
| `CoordinateParsers.test.ts`       | All four format parsers — valid inputs, edge cases, invalid inputs |
| `CoordinateConverter.test.ts`     | `parseCoordinates` — auto-detection, null cases                    |
| `coordinate.utils.test.ts`        | Validators, `formatCoordinates`                                    |
| `coordinate.format.utils.test.ts` | `formatDmsCoordinates`, `formatUtmCoordinates` — round-trips       |

Run with: `npm test`
