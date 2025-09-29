import {
  getSellerWorkspaceId,
  getWaConfig,
  getWorkspace,
  store,
  useAppSelector,
  usePublishMessageMutation,
} from '@zonofi/zono-money-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MessageType } from '../../constants';
import moment from 'moment';
import { MessagePayload } from '@zonofi/common/schema/message/inferface';

interface MessageInputCoreProps {
  channelId: string;
  conversationId: string;
  handleSendMsg: () => void;
}

export const useMessageInput = ({
  channelId,
  conversationId,
  handleSendMsg,
}: MessageInputCoreProps) => {
  const workspace = useAppSelector(getWorkspace);
  const waConfig = useAppSelector(getWaConfig);
  const sellerWorkspaceId = getSellerWorkspaceId(store.getState());
  const waConfigId = waConfig?.id;
  console.log('waConfigId: ', waConfigId);
  const user = workspace?.user;
  const userId = user?.id;

  const [publish, sendMsgRes] = usePublishMessageMutation();

  const [text, setText] = useState('');
  const [loader, setLoader] = useState(false);
  const [messageType, setMessageType] = useState<MessageType>(MessageType.TEXT);

  const handleInputChange = (newText: string) => {
    setText(newText);
  };

  const isValidInputText = useCallback(() => {
    return !!text.trim().length;
  }, [text]);

  const inputDisabled = useMemo(
    () => loader || !isValidInputText(),
    [isValidInputText, loader]
  );

  const clearInput = () => {
    setText('');
  };

  const sendMessage = async (selectedOption: string) => {
    if (loader) return;
    try {
      if (!isValidInputText()) return;
      const messageId = uuidv4() as string;
      const message = {
        _id: messageId,
        text,
        type: messageType,
        source: 'system',
        sId: userId,
        cId: channelId,
        cAt: moment().valueOf(),
        user: {
          firstName: user?.firstName ?? '',
          lastName: user?.lastName ?? '',
          mobile: user?.mobile ?? '',
          email: user?.email ?? '',
          id: userId,
        },
        waConfigId: waConfigId,
        chnType: 'C',
        _v: 2,
      } as MessagePayload;
      setLoader(true);

      const payload = {
        sellerWorkspaceId,
        conversationId,
        channelId,
        message,
        isInternalNote: selectedOption === 'internalNotes',
      };

      publish(payload);

      clearInput();
    } catch (e) {
      console.error('ERROR: ', e);
    } finally {
      setLoader(false);
    }
    setText('');
    setMessageType(MessageType.TEXT);
  };

  useEffect(() => {
    if (sendMsgRes && sendMsgRes?.isSuccess) {
      handleSendMsg();
    }
  }, [sendMsgRes]);

  return {
    sendMessage,
    handleInputChange,
    text,
    isValidInputText,
    loader,
    inputDisabled,
  };
};
