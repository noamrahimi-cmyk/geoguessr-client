/**
 * Fluent builder for coordinate-matching regular expressions.
 *
 * Methods that represent data fields (numbers, hemisphere letters) wrap
 * their pattern in a capture group so parsers can extract values by index.
 * Structural methods (separators, symbols) are non-capturing.
 *
 * Call .build() to obtain the final RegExp, anchored with ^ and $ and
 * compiled with the case-insensitive flag.
 */
export class RegexBuilderCoordinates {
  private pattern = '';

  // ---------------------------------------------------------------------------
  // Data-capturing methods
  // ---------------------------------------------------------------------------

  /**
   * Matches N digits (or a range of N–M digits), wrapped in a capture group.
   *
   * @param min — minimum digit count
   * @param max — maximum digit count (defaults to min for exact match)
   */
  integer(min: number, max: number = min): this {
    const quantifier = min === max ? `{${min}}` : `{${min},${max}}`;
    this.pattern += `(\\d${quantifier})`;
    return this;
  }

  /** Unsigned decimal number (int or float), wrapped in a capture group. */
  decimal(): this {
    this.pattern += `(\\d+(?:\\.\\d+)?)`;
    return this;
  }

  /** Signed decimal number (±int or ±float), wrapped in a capture group. */
  signedDecimal(): this {
    this.pattern += `(-?\\d+(?:\\.\\d+)?)`;
    return this;
  }

  /** Latitude hemisphere letter N or S, wrapped in a capture group. */
  latHemisphere(): this {
    this.pattern += `([NSns])`;
    return this;
  }

  /** Longitude hemisphere letter E or W, wrapped in a capture group. */
  lngHemisphere(): this {
    this.pattern += `([EWew])`;
    return this;
  }

  /**
   * UTM zone letter (MGRS latitude bands C–X, excluding I and O),
   * wrapped in a capture group.
   */
  utmZoneLetter(): this {
    this.pattern += `([C-HJ-NP-X])`;
    return this;
  }

  // ---------------------------------------------------------------------------
  // Structural (non-capturing) methods
  // ---------------------------------------------------------------------------

  /** Degree symbol — matches ° or º. */
  degrees(): this {
    this.pattern += `[°º]`;
    return this;
  }

  /** Mandatory minute apostrophe — matches ' or the Unicode right-single-quote. */
  minuteMark(): this {
    this.pattern += `['\\u2019]`;
    return this;
  }

  /** Optional minute apostrophe (used in decimal-minutes format). */
  minuteOption(): this {
    this.pattern += `'?`;
    return this;
  }

  /** Optional second double-quote — matches " or the Unicode right-double-quote. */
  secondMark(): this {
    this.pattern += `["\\u201D]?`;
    return this;
  }

  /** Zero or more whitespace characters. */
  optionalSpace(): this {
    this.pattern += `\\s*`;
    return this;
  }

  /** One or more whitespace characters. */
  space(): this {
    this.pattern += `\\s+`;
    return this;
  }

  /** A single optional space (e.g. between UTM zone number and letter). */
  optionalOneSpace(): this {
    this.pattern += `\\s?`;
    return this;
  }

  /** Comma or whitespace separator between lat and lng components. */
  separator(): this {
    this.pattern += `[,\\s]+`;
    return this;
  }

  // ---------------------------------------------------------------------------
  // Terminal
  // ---------------------------------------------------------------------------

  /** Builds the final RegExp, adding ^ / $ anchors and the 'i' flag. */
  build(): RegExp {
    return new RegExp(`^${this.pattern}$`, 'i');
  }
}
