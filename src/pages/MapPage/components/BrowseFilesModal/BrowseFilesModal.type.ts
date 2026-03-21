export interface AssetFile {
  path: string;
  filename: string;
  url: string;
  date: Date | null;
}

export interface BrowseFilesModalProps {
  onFileSelect: (file: File) => void;
}
