import { MessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import {
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  getChatId,
  getGotCustomerDetails,
  getAllMessages,
  getCustomerChannelId,
} from '@zonofi/simulator-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMessageListCore } from '@zonofi/simulator-chats-common/components/message-list';
import { usePubnubListener } from '@zonofi/simulator-chats-common/hooks/pubnub-listener';
import { useSearchParams } from 'react-router-dom';
import { SimulatorScreenEnum } from '../../../common/interface';
import { useWhatsAppApi } from './use-whatsapp-api';
import { useMessageState } from './use-message-state';
import { useMenuState } from './use-menu-state';
import { useTypingIndicator } from './use-typing-indicator';
import { processGroupedMessages } from './process-grouped-messages';
import { updateReduxStateForMessage } from './update-redux-state-for-message';
import { handleApiResponse } from './handle-api-response';

export const useMobileWhatsappSimulator = () => {
  const [searchParams] = useSearchParams();
  const localhostPort = searchParams.get('port');

  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const {
    msgText,
    setMsgText,
    replyData,
    setReplyData,
    clearMessage,
    handleKeyDown,
  } = useMessageState();
  const menuState = useMenuState();
  const { setTypingIndicator } = useTypingIndicator();
  const { sendMessage } = useWhatsAppApi();

  const [zonoMoneyUrl, setZonoMoneyUrl] = useState('');
  const [simulatorScreen, setSimulatorScreen] = useState<SimulatorScreenEnum>(
    SimulatorScreenEnum.WHATSAPP
  );

  const chatId = useAppSelector(getChatId);
  const channelId = useAppSelector(getCustomerChannelId);
  const messages = useAppSelector(getAllMessages) as MessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const gotCustomerDetails = useAppSelector(getGotCustomerDetails);

  useMessageListCore({ channelId });
  usePubnubListener();

  const groupedMessages = useMemo(
    () => processGroupedMessages(messages),
    [messages]
  );

  const sendWhatsappMessage = useCallback(async () => {
    const trimmedText = msgText.trim();
    if (!trimmedText || !workspaceId) return;

    try {
      const msgUUID = updateReduxStateForMessage(
        trimmedText,
        chatId,
        workspace
      );
      clearMessage();
      scrollToBottom();
      setTypingIndicator(true);

      const response = await sendMessage(
        trimmedText,
        {
          chatId,
          workspaceId,
          isInitCall: !gotCustomerDetails,
        },
        localhostPort
      );

      if (response) {
        handleApiResponse(response, chatId, workspaceId);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setTypingIndicator(false);
    }
  }, [
    msgText,
    workspaceId,
    chatId,
    gotCustomerDetails,
    localhostPort,
    clearMessage,
    setTypingIndicator,
    sendMessage,
  ]);

  const scrollToBottom = useCallback(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, []);

  const scrollToItem = useCallback((key: string) => {
    const element = chatContainerRef.current?.querySelector(
      `[data-key="${key}"]`
    ) as HTMLElement;
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  useEffect(() => {
    if (workspaceId && !chatId && !gotCustomerDetails) {
      sendMessage('Hi', { workspaceId, isInitCall: true }, localhostPort)
        .then(
          (response) => response && handleApiResponse(response, '', workspaceId)
        )
        .catch(console.error);
    }
  }, [workspaceId, chatId, gotCustomerDetails]);

  useEffect(() => {
    scrollToBottom();
  }, [groupedMessages, scrollToBottom]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'BACK_TO_WHATSAPP_CLICKED') {
        if (event.data?.payload?.goBackToWhatsapp) {
          setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return {
    sendWhatsappMessage,
    handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const shouldSend = handleKeyDown(e);
      if (shouldSend) sendWhatsappMessage();
    },
    msgText,
    setMsgText,
    replyData,
    simulatorScreen,
    setSimulatorScreen,
    zonoMoneyUrl,
    groupedMessages,
    ...menuState,
    chatContainerRef,
    containerRef,
    inputRef,
    scrollToItem,
    scrollToBottom,
    firmName: workspace?.spaceName || '',

    clickOnReplyMessage: ({ key, msgId, replyForMessage }: any) => {
      inputRef.current?.focus();
      setReplyData({ key, msgId, replyForMessage });
    },
    closeReplyToMessage: () => setReplyData(null),
    sendSampleQuestion: (val: string) => {
      setMsgText(val);
      inputRef.current?.focus();
    },

    changeToZonoMoneySimulator: (url: string) => {
      const separator = url.includes('?') ? '&' : '?';
      setZonoMoneyUrl(`${url}${separator}isSimulation=true`);
      setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
    },
  };
};
