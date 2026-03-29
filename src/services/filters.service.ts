// Interfaces
import { DrawnShapeUrl, FiltersPanelFilters } from '@/interfaces';

/**
 * Sends the active shape and filter state to the backend query endpoint.
 * Fire-and-forget — does not block the UI.
 */
export const filtersService = {
  send: (shape: DrawnShapeUrl, filters: FiltersPanelFilters): void => {
    fetch(import.meta.env.VITE_FILTERS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shape, filters }),
    }).catch((err: unknown) => {
      console.warn('[filters service] Failed to send:', err);
    });
  },
};
