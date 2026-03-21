// Interfaces
import { User } from './auth.interfaces';

export type LogEventType = 'search' | 'copy' | 'upload' | 'submit';

export type LogStage = 'sending' | 'received';

export interface LogEvent {
  user: User | null;
  eventType: LogEventType;
  payload: string;
  stage?: LogStage;
}
