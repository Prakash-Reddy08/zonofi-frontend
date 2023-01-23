import { initialize } from './InitializeChats';
import {
  isMessageTypeVersionHigher,
  isMessageTypeVersionSupported,
  getConfigMessageType,
  getMessageTypeVersion,
} from './MessageVersion';

export default {
  initialize,
  isMessageTypeVersionHigher,
  isMessageTypeVersionSupported,
  getConfigMessageType,
  getMessageTypeVersion,
};

export * from './MessageVersion';
