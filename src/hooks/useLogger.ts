// Services
import { sendLog } from '@/services/log.service';

// Interfaces
import { LogEventType, LogStage } from '@/interfaces/log.interfaces';

// Local Hooks
import { useAuth } from './useAuth';

// Add the `user` field to `sendLog`
export const useLogger = () => {
  const { user } = useAuth();

  const log = (eventType: LogEventType, payload: string, stage?: LogStage): void => {
    sendLog({ user: user, eventType, payload, stage });
  };

  return { log };
};
