// Interfaces
import { LogEvent } from '@/interfaces/log.interfaces';

/**
 * Internal transport function — sends a structured log body to the log handler.
 * Fire-and-forget: errors are silently caught so logging never blocks the UI.
 *
 * Do not call this directly from application code.
 * Use the `useLogger` hook, which resolves the authenticated user and exposes
 * the unified `log(eventType, payload, stage?)` API.
 */
export const sendLog = (event: LogEvent): void => {
  fetch(import.meta.env.VITE_LOGS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user: event.user,
      eventType: event.eventType,
      payload: event.payload,
      stage: event.stage,
      metadata: {
        timestamp: new Date().toISOString(),
        url: window.location.href,
      },
    }),
  }).catch((err: unknown) => {
    console.warn('[log service] Failed to send log:', err);
  });
};
