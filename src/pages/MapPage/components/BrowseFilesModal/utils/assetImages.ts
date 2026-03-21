const rawImages = import.meta.glob<string>('/assets/*.{jpg,jpeg,png,gif,webp}', {
  query: '?url',
  import: 'default',
  eager: true,
});

export interface AssetImageEntry {
  path: string;
  filename: string;
  url: string;
}

export const getAssetImageEntries = (): AssetImageEntry[] =>
  Object.entries(rawImages).map(([path, url]) => ({
    path,
    filename: path.split('/').pop() ?? path,
    url,
  }));
