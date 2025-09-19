import { v4 as uuidv4 } from 'uuid';
import { dispatch, upsertMessage } from '@zonofi/simulator-store';

export const updateReduxStateForMessage = (
  text: string,
  chatId: string,
  workspace: any
) => {
  const msgUUID = uuidv4();
  const msg = {
    channel: chatId,
    message: {
      waConfigId: 'zotok-mock',
      _id: msgUUID,
      waConfig: {
        id: 'zotok-mock',
        displayName: 'ZoTok Mock',
        whatsappPhoneNo: workspace?.user?.mobile?.slice(1),
        provider: 'zotok',
        wabaId: 'zotokmockwabaid',
      },
      type: 'text',
      text: text,
      cAt: Date.now() + '0000',
      user: { fName: workspace?.spaceName || '' },
      chnType: 'C',
      _v: 2,
      source: 'whatsapp',
      intent: '',
    },
    messageType: null,
    uuid: uuidv4(),
    timetoken: Date.now() + '0000',
  };

  dispatch(upsertMessage(msg));
  return msgUUID;
};
