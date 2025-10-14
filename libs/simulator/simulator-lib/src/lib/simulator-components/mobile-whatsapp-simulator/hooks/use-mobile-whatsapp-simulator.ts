import { v4 as uuidv4 } from 'uuid';
import { groupMessagesByDay } from '@zonofi/simulator-chats-common/functions/group-messages-by-day';
import { WidgetMessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import {
  dispatch,
  getCurrentChannelId,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  updateShowTypingIndicator,
  upsertMessage,
  updateChatId,
  getChatId,
  updateCustomer,
  getGotCustomerDetails,
  updateGotCustomerDetails,
  getAllMessages,
  getChatWidgetTheme,
  updateTheme,
  RegisteredCustomer,
  getTypebotCustomerId,
  getTypebotId,
} from '@zonofi/simulator-store';
import { isEmpty } from 'lodash';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMessageListCore } from '@zonofi/simulator-chats-common/components/message-list';
import { usePubnubListener } from '@zonofi/simulator-chats-common/hooks/pubnub-listener';
import { useSearchParams } from 'react-router-dom';
import { ReplyData, SimulatorScreenEnum } from '../../../common/interface';
import { getConfigValue } from '@zonofi/simulator-common/functions/get-config-value/get-config-value';
import { axiosWithAuth } from '../../../common/axios-config';
import axios from 'axios';

interface ConfigData {
  branding: {
    primaryColor: string;
    homeScreenLogo: string;
    launcherLogo: string;
    closeLogo?: string;
  };
  welcomeMessage: string;
  launcher: {
    position: string;
    sideSpacing: number;
    bottomSpacing: number;
  };
  workspaceDetails: {
    id: string;
    createdDate: string;
    updatedDate: string;
    spaceName: string;
    location: null;
    address: null;
    userId: string;
    updatedBy: null;
    profilePic: null;
    timeZone: string;
    defaultCurrencyCode: string;
    isoLanguageCode: string;
    isSelfOnboarded: number;
    code: string;
    isSeller: number;
    isBuyer: number;
  };
}

interface LauncherMessage {
  type: 'INIT_PARAMS';
  params: {
    config: ConfigData;
  };
  source: 'launcher-script';
}

export const useMobileWhatsappSimulator = () => {
  const [searchParams] = useSearchParams();
  const localhostPort = searchParams.get('port');
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [msgText, setMsgText] = useState<string>('');
  const [quickReply, setQuickReply] = useState<string>('');
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [msgId, setMsgId] = useState<string>('');
  const [openWelcomeMenu, setOpenWelcomeMenu] = useState<boolean>(false);
  const [replyData, setReplyData] = useState<ReplyData | null>(null);
  const [zonoMoneyUrl, setZonoMoneyUrl] = useState<string>('');
  const [simulatorScreen, setSimulatorScreen] = useState<SimulatorScreenEnum>(
    SimulatorScreenEnum.WHATSAPP
  );
  const [workspaceDetails, setWorkspaceDetails] = useState<any>(null);
  const [hideInput, setHideInput] = useState<boolean>(false);
  const chatId = useAppSelector(getChatId);
  const typebotCustomerId = useAppSelector(getTypebotCustomerId);
  const typebotId = useAppSelector(getTypebotId);
  const channelId = useAppSelector(getCurrentChannelId);
  const messages = useAppSelector(getAllMessages) as WidgetMessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const gotCustomerDetails = useAppSelector(getGotCustomerDetails);
  const chatWidgetTheme = useAppSelector(getChatWidgetTheme);

  useMessageListCore({ channelId });
  usePubnubListener();

  const initChatApiCall = (message: string) => {
    const params = new URLSearchParams();
    if (chatId) {
      params.set('chatId', chatId);
    }
    if (workspaceId) {
      params.set('sellerWorkspaceId', workspaceId);
    }
    setHideInput(false);
    updateReduxStateForMessage(message);
    const queryParams = params.toString() ? `?${params.toString()}` : '';
    const baseUrl = localhostPort
      ? `http://localhost:${localhostPort}`
      : `${getConfigValue('API_ENDPOINT')}${localhostPort ? '' : 'hub'}`;
    const url = `${baseUrl}/bot/api/v1/chat/init/${workspaceId}${queryParams}`;
    axios
      .post(url, { message: message }, { withCredentials: false })
      .then((response) => {
        if (response?.data) {
          dispatch(updateShowTypingIndicator(false));
          typingTimeoutRef.current = null;
          if (response?.data?.chatId) {
            dispatch(updateChatId(response.data.chatId));
          }
          if (response?.data?.messages) {
            const channel = chatId ?? response?.data?.chatId ?? '';
            const messages = response?.data?.messages ?? [];
            if (!isEmpty(response?.data?.inputs)) {
              setHideInput(true);
            } else {
              setHideInput(false);
            }
            messages?.map((message, index) => {
              const incomingMessage: WidgetMessageEnvelope = {
                channel: channel,
                timetoken: Date.now() + '0000',
                message: {
                  sId: workspaceId ?? '',
                  _id: message?.id ?? uuidv4(),
                  type: message.type ?? MessageType.TEXT,
                  text: message.text?.body ?? '',
                  template: message.interactive ?? {},
                  user: {
                    fName: 'ZoAI • AI Agent',
                  },
                },
                ...(messages.length <= 1 || index !== messages.length - 1
                  ? { inputs: response?.data?.inputs ?? [] }
                  : {}),
              };
              dispatch(upsertMessage(incomingMessage));
            });
          }
          if (response?.data?.customer) {
            const customer: RegisteredCustomer = response.data.customer;

            if (
              customer.id &&
              customer.channelId &&
              customer.token &&
              customer.refreshToken
            ) {
              dispatch(updateGotCustomerDetails(true));
              dispatch(updateCustomer(customer));
            }
          }
        }
      })
      .catch((err) => {
        typingTimeoutRef.current = setTimeout(() => {
          dispatch(updateShowTypingIndicator(false));
          typingTimeoutRef.current = null;
        }, 15000);
      });
  };

  const chatApiCall = (message: string, contextId?: string) => {
    const params = new URLSearchParams();
    const msgUUID = updateReduxStateForMessage(message);
    if (workspaceId) {
      params.set('sellerWorkspaceId', workspaceId);
    }
    if (chatId) {
      params.set('chatId', chatId);
    }
    const queryParams = params.toString() ? `?${params.toString()}` : '';
    const baseUrl = localhostPort
      ? `http://localhost:${localhostPort}`
      : `${getConfigValue('API_ENDPOINT')}${localhostPort ? '' : 'hub'}`;
    const url = `${baseUrl}/bot/api/v1/chat${queryParams}`;
    axiosWithAuth.post(url, {
      object: 'whatsapp_business_account',
      entry: [
        {
          id: '518047538061874',
          changes: [
            {
              field: 'messages',
              value: {
                messages: [
                  {
                    ...(contextId
                      ? {
                          context: {
                            id: contextId,
                          },
                        }
                      : {}),
                    id: msgUUID,
                    type: 'text',
                    text: {
                      body: message,
                    },
                  },
                ],
              },
            },
          ],
        },
      ],
    });
  };

  const previewApiCall = (message: string) => {
    const params = new URLSearchParams();
    if (chatId) {
      params.set('chatId', chatId);
    }
    if (typebotCustomerId) {
      params.set('customerId', typebotCustomerId);
    }
    if (typebotId) {
      params.set('typebotId', typebotId);
    }
    if (workspaceId) {
      params.set('sellerWorkspaceId', workspaceId);
    }
    setHideInput(false);
    updateReduxStateForMessage(message);
    const queryParams = params.toString() ? `?${params.toString()}` : '';
    const baseUrl = localhostPort
      ? `http://localhost:${localhostPort}`
      : `${getConfigValue('API_ENDPOINT')}${localhostPort ? '' : 'hub'}`;
    const url = `${baseUrl}/bot/api/v1/chat/preview/${workspaceId}${queryParams}`;
    axios
      .post(url, { message: message })
      .then((response) => {
        if (response?.data) {
          dispatch(updateShowTypingIndicator(false));
          typingTimeoutRef.current = null;
          if (response?.data?.chatId) {
            dispatch(updateChatId(response.data.chatId));
          }
          if (response?.data?.messages) {
            const channel = chatId ?? response?.data?.chatId ?? '';
            const messages = response?.data?.messages ?? [];
            if (!isEmpty(response?.data?.inputs)) {
              setHideInput(true);
            } else {
              setHideInput(false);
            }
            messages?.map((message, index) => {
              const incomingMessage: WidgetMessageEnvelope = {
                channel: channel,
                timetoken: Date.now() + '0000',
                message: {
                  sId: workspaceId ?? '',
                  _id: message?.id ?? uuidv4(),
                  type: message.type ?? MessageType.TEXT,
                  text: message.text?.body ?? '',
                  template: message.interactive ?? {},
                  user: {
                    fName: 'ZoAI • AI Agent',
                  },
                },
                ...(messages.length <= 1 || index !== messages.length - 1
                  ? { inputs: response?.data?.inputs ?? [] }
                  : {}),
              };
              dispatch(upsertMessage(incomingMessage));
            });
            window.parent.postMessage(
              {
                source: 'iframe',
                type: 'DATA_TO_TYPEBOT',
                payload: {
                  blockId: response?.data?.blockId ?? '',
                  groupId: response?.data?.groupId ?? '',
                },
              },
              '*'
            );
          }
          if (response?.data?.customer) {
            const customer: RegisteredCustomer = response.data.customer;

            if (
              customer.id &&
              customer.channelId &&
              customer.token &&
              customer.refreshToken
            ) {
              dispatch(updateGotCustomerDetails(true));
              dispatch(updateCustomer(customer));
            }
          }
        }
      })
      .catch((err) => {
        typingTimeoutRef.current = setTimeout(() => {
          dispatch(updateShowTypingIndicator(false));
          typingTimeoutRef.current = null;
        }, 15000);
      });
  };

  const publishChatMessage = (message: string, contextId?: string) => {
    dispatch(updateShowTypingIndicator(true));
    typebotCustomerId
      ? previewApiCall(message)
      : gotCustomerDetails
      ? chatApiCall(message, contextId)
      : initChatApiCall(message);
  };

  const groupedMessages: (string | WidgetMessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    const msgs: (string | WidgetMessageEnvelope)[] = Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        (msgList as WidgetMessageEnvelope[]).some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .reduce((acc: (string | WidgetMessageEnvelope)[], [k, v]) => {
        const temp = (v as WidgetMessageEnvelope[]).filter(
          (item) => item.message.type !== MessageType.CHANNEL_UPDATE
        );
        if (temp.length > 0) {
          acc.push(...(v as WidgetMessageEnvelope[]));
          acc.push(k);
        }
        return acc;
      }, []);
    return msgs;
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      if (e.shiftKey) {
        return;
      } else {
        e.preventDefault();
        if (!isEmpty(msgText.trim())) {
          sendWhatsappMessage();
        }
      }
    }
  };

  const onOpenMenu = () => {
    setOpenMenu(true);
  };

  const onCloseMenu = () => {
    setOpenMenu(false);
  };

  const onOpenWelcomeMenu = () => {
    setOpenWelcomeMenu(true);
  };

  const onCloseWelcomeMenu = () => {
    setOpenWelcomeMenu(false);
  };

  const onMenuClick = (menuItems: any[], msgId: string) => {
    setMenuItems(menuItems);
    onOpenMenu();
    setMsgId(msgId);
  };

  const onMenuItemClick = (quickReply: string) => {
    setQuickReply(quickReply);
  };

  const onSendMenuClick = () => {
    publishChatMessage(quickReply, msgId);
    setMsgId('');
    setQuickReply('');
    onCloseMenu();
  };

  const onSendWelcomeMenuOption = () => {
    publishChatMessage(quickReply);
    setQuickReply('');
    onCloseWelcomeMenu();
  };

  const publishQuickReply = (contextId: string, text: string) => {
    publishChatMessage(text);
  };

  const changeToZonoMoneySimulator = (url: string) => {
    const separator = url.includes('?') ? '&' : '?';
    setZonoMoneyUrl(`${url}${separator}isSimulation=true&hideTour=true`);
    setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
  };

  const updateReduxStateForMessage = (
    msgText: string,
    rFor?: string
  ): string => {
    const msgUUID = uuidv4();
    const msg = {
      channel: chatId,
      message: {
        _id: msgUUID,
        ...(rFor ? { rFor: rFor } : {}),
        type: 'text',
        text: msgText?.trim(),
        cAt: Date.now() + '0000',
        user: {
          fName: workspace?.spaceName || '',
        },
        chnType: 'C',
        _v: 2,
        source: 'whatsapp',
        intent: '',
      },
      messageType: null,
      uuid: uuidv4(),
      timetoken: Date.now() + '0000',
    };
    dispatch(upsertMessage({ ...msg }));
    return msgUUID;
  };

  const sendWhatsappMessage = () => {
    if (!isEmpty(msgText.trim())) {
      publishChatMessage(msgText.trim());
      setReplyData(null);
      setMsgText('');
      scrollToBottom();

      // Clear any existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set timeout to reset typing indicator after 15 seconds
      typingTimeoutRef.current = setTimeout(() => {
        dispatch(updateShowTypingIndicator(false));
        typingTimeoutRef.current = null;
      }, 15000);
    }
  };

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  const scrollToItem = useCallback(
    (key: string) => {
      if (
        !groupedMessages.some(
          (msg) => typeof msg === 'object' && msg?.message?._id === key
        )
      ) {
        console.warn('Message not found in allMessages, skipping scroll');
        return;
      }

      const ref = chatContainerRef;
      const item = ref?.current?.querySelector(
        `[data-key="${key}"]`
      ) as HTMLElement | null;

      if (item && ref?.current) {
        const parent = ref.current;

        const parentHeight = parent.clientHeight;
        const itemTop = item.offsetTop;
        const itemHeight = item.clientHeight;

        const scrollPosition = itemTop - parentHeight / 2 + itemHeight / 2;
        parent.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        });
        item.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        console.warn('Message element not found in DOM, skipping scroll');
      }
    },
    [groupedMessages]
  );

  const sendSampleQuestion = (val: string) => {
    setMsgText(val);
    inputRef?.current?.focus();
  };

  const clickOnReplyMessage = ({
    key,
    msgId,
    replyForMessage,
  }: {
    I;
    key: string;
    msgId: string;
    replyForMessage: WidgetMessageEnvelope;
  }) => {
    inputRef?.current?.focus();
    setReplyData({
      key: key,
      msgId: msgId,
      replyForMessage: replyForMessage,
    });
  };

  const closeReplyToMessage = () => {
    setReplyData(null);
  };

  useEffect(() => {
    if (workspaceId && !chatId) publishChatMessage('Hi');
  }, [chatId, workspaceId]);

  useEffect(() => {
    scrollToBottom();
  }, [groupedMessages]);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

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

  useEffect(() => {
    const handleMessage = (event: MessageEvent<LauncherMessage>) => {
      // In production, verify the origin for security
      // if (event.origin !== 'https://your-parent-domain.com') return;

      console.log('Received message in React app:', event.data, event);

      if (
        event.data.type === 'INIT_PARAMS' &&
        event.data.source === 'launcher-script'
      ) {
        const { config: receivedConfig } = event.data.params;

        dispatch(updateTheme({ branding: receivedConfig.branding }));
        setWorkspaceDetails(receivedConfig?.workspaceDetails ?? null);
      }
    };

    // Add event listener
    window.addEventListener('message', handleMessage);

    // Cleanup
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return {
    changeToZonoMoneySimulator,
    chatContainerRef,
    clickOnReplyMessage,
    closeReplyToMessage,
    containerRef,
    firmName: workspaceDetails?.spaceName || 'Zotok',
    groupedMessages,
    handleKeyDown,
    hideInput,
    inputRef,
    menuItems,
    msgText,
    onCloseMenu,
    onCloseWelcomeMenu,
    onMenuClick,
    onMenuItemClick,
    onOpenMenu,
    onOpenWelcomeMenu,
    onSendMenuClick,
    onSendWelcomeMenuOption,
    openMenu,
    openWelcomeMenu,
    publishChatMessage,
    publishQuickReply,
    replyData,
    scrollToItem,
    sendSampleQuestion,
    sendWhatsappMessage,
    setMsgText,
    setSimulatorScreen,
    simulatorScreen,
    quickReply,
    zonoMoneyUrl,
    chatWidgetTheme,
  };
};
