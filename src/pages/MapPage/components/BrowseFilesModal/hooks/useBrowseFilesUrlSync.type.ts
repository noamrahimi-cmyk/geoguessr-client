export interface UseBrowseFilesUrlSyncReturn {
  browseOpen: boolean;
  nameFilter: string;
  dates: [string, string];
  openModal: () => void;
  closeModal: () => void;
  setNameFilter: (v: string) => void;
  setDates: (v: [string, string]) => void;
}
