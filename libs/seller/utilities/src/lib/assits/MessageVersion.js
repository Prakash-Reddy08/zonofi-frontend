import { envConfig } from './envConfig';

console.log(envConfig, 'RERE');
// let messageVersion = JSON.parse(envConfig.getConfigValue('MESSAGE_VERSION'));

export const getConfigMessageType = (msgType) => {
  let messageTypes = {
    // ACPT: 'Offerchat',
    // NEGO: 'Offerchat',
    // EXPR: 'Offerchat',
    // EXPI: 'Offerchat',
    // RJCT: 'Offerchat',
    // PAID: 'Offerchat',
    // PCON: 'Offerchat',
    // INVO: 'Offerchat',
    // MODF: 'Offerchat',
    // SDAC: 'Deal',
    GRPC: 'ChatMessage',
    GRPR: 'ChatMessage',
    GRPU: 'ChatMessage',
    ONBD: 'ChatMessage',
    INVO: 'ChatMessage',
    TMLN: 'ChatMessage',
    VOTC: 'ChatMessage',
    BATC: 'ChatMessage',
    '': 'ChatMessage',
    // DWNL: 'Offerchat',
    // SHAR: 'Offerchat',
    WSMC: 'ChatMessage', // Todo: Get this verified
    WSIS: 'ChatMessage',
    CLMC: 'ChatMessage',
    CLMS: 'ChatMessage',
    DWLD: 'ChatMessage',
    WSMU: 'ChatMessage',
    WSMR: 'ChatMessage',
    CLMU: 'ChatMessage',
    CLMR: 'ChatMessage',
    ORDR: 'ChatMessage',
    THMC: 'ChatMessage',
  };

  return messageTypes[msgType];
};

export const getMessageTypeVersion = (msgType) => {
  const configMsgType = getConfigMessageType(msgType);
  // return messageVersion[configMsgType];
};

export const isMessageTypeVersionSupported = (msgType, msgVersion) => {
  // It appears that from the place where this function was exported expects integer in msgVersion
  // However current backend is sending a string with prefix 'v' Ex - v1
  // For Now, I am short circuiting this function for WSMC type messages, untell this gets cleared
  if (msgType === 'WSMC' || msgType === 'WSIS' || msgVersion === 2) return true;

  msgVersion = msgVersion ? msgVersion : 'v1';
  const configMsgVersion = getMessageTypeVersion(msgType);
  return msgVersion === configMsgVersion ? true : false;
};

export const isMessageTypeVersionHigher = (msgType, msgVersion) => {
  msgVersion = msgVersion ? msgVersion : 'v1';
  const configMsgVersion = getMessageTypeVersion(msgType);
  return msgVersion > configMsgVersion ? true : false;
};
