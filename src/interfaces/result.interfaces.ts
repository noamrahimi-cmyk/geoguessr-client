export interface ResultItem {
  stars: number; // 0–3
  coordinates: [string, string]; // [lat, lng] as strings
  image: string; // S3 URL
  dateTaken: string;
}
