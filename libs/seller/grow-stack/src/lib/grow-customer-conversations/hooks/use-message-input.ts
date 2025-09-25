import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getWorkspaceId,
  getUserData,
  getWaConfig,
  getWorkspace,
  store,
  useAppSelector,
  usePublishMessageMutation,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { MessageType } from '../constants';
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
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const waConfigId = waConfig?.[0]?.id;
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

  const sendMessage = async (internalNote?: boolean) => {
    if (loader) return;
    try {
      if (!isValidInputText()) return;
      const messageId = uuidv4() as string;
      let message = {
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
        channelId,
        conversationId,
        ...(internalNote ? { isInternalNote: true } : {}),
        message,
        sellerWorkspaceId,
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
