export type Zone = 'A' | 'B' | 'C' | 'D';
export type ImageType = 'Example A' | 'Example B';

export const VALID_ZONES: Zone[] = ['A', 'B', 'C', 'D'];
export const VALID_IMAGE_TYPES: ImageType[] = ['Example A', 'Example B'];

export const parseParam = <T extends string>(value: string | null, validValues: T[]): T | undefined =>
  validValues.find((v) => v === value);

