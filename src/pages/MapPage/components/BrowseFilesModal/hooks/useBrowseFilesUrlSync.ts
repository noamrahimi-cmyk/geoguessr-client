// React Router
import { useSearchParams } from 'react-router-dom';

// Types
import { UseBrowseFilesUrlSyncReturn } from './useBrowseFilesUrlSync.type';

export const useBrowseFilesUrlSync = (): UseBrowseFilesUrlSyncReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const browseOpen = searchParams.get('browseModal') === 'true';
  const nameFilter = searchParams.get('browseFilter') ?? '';
  const dates: [string, string] = [
    searchParams.get('browseFrom') ?? '',
    searchParams.get('browseTo') ?? '',
  ];

  const openModal = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('browseModal', 'true');
      return next;
    });

  const closeModal = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('browseModal');
      next.delete('browseFilter');
      next.delete('browseFrom');
      next.delete('browseTo');
      return next;
    });

  const setNameFilter = (v: string) =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      v ? next.set('browseFilter', v) : next.delete('browseFilter');
      return next;
    });

  const setDates = ([from, to]: [string, string]) =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      from ? next.set('browseFrom', from) : next.delete('browseFrom');
      to ? next.set('browseTo', to) : next.delete('browseTo');
      return next;
    });

  return { browseOpen, nameFilter, dates, openModal, closeModal, setNameFilter, setDates };
};
