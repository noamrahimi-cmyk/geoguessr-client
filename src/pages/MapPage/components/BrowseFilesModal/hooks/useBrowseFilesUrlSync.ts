// React Router
import { useSearchParams } from 'react-router-dom';

// Constants
import { QUERY_PARAMS } from '@/constants';

// Types
import { UseBrowseFilesUrlSyncReturn } from './useBrowseFilesUrlSync.type';

export const useBrowseFilesUrlSync = (): UseBrowseFilesUrlSyncReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const browseOpen = searchParams.get(QUERY_PARAMS.BROWSE.MODAL) === 'true';
  const nameFilter = searchParams.get(QUERY_PARAMS.BROWSE.FILTER) ?? '';
  const dates: [string, string] = [
    searchParams.get(QUERY_PARAMS.BROWSE.FROM) ?? '',
    searchParams.get(QUERY_PARAMS.BROWSE.TO) ?? '',
  ];

  const openModal = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(QUERY_PARAMS.BROWSE.MODAL, 'true');
      return next;
    });

  const closeModal = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(QUERY_PARAMS.BROWSE.MODAL);
      next.delete(QUERY_PARAMS.BROWSE.FILTER);
      next.delete(QUERY_PARAMS.BROWSE.FROM);
      next.delete(QUERY_PARAMS.BROWSE.TO);
      return next;
    });

  const setNameFilter = (v: string) =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      v ? next.set(QUERY_PARAMS.BROWSE.FILTER, v) : next.delete(QUERY_PARAMS.BROWSE.FILTER);
      return next;
    });

  const setDates = ([from, to]: [string, string]) =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      from ? next.set(QUERY_PARAMS.BROWSE.FROM, from) : next.delete(QUERY_PARAMS.BROWSE.FROM);
      to ? next.set(QUERY_PARAMS.BROWSE.TO, to) : next.delete(QUERY_PARAMS.BROWSE.TO);
      return next;
    });

  return { browseOpen, nameFilter, dates, openModal, closeModal, setNameFilter, setDates };
};
