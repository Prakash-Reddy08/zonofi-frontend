import { v4 as uuidv4 } from 'uuid';
import { groupMessagesByDay } from '@zonofi/simulator-chats-common/functions/group-messages-by-day';
import { useGetChannelDetails } from '@zonofi/simulator-chats-common/hooks/get-channel-details';
import { MessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import {
  CustomerSearchResponse,
  dispatch,
  getChannelMessages,
  getCurrentChannelId,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  updateShowTypingIndicator,
  upsertMessage,
  updateFeedbackGoodCount,
  updateFeedbackBadCount,
  updateLocalhostPort,
  SendWhatsappMessageRequest,
  updateChatId,
  getChatId,
  updateCustomer,
  getGotCustomerDetails,
  updateGotCustomerDetails,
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

interface PublishWhatsapp {
  name: string;
  customerPhone: string;
  text?: string;
  type?: string;
  intent?: string;
  reaction?: string;
  replyText?: string;
  contextId?: string;
  passContextId?: boolean;
  _id?: string;
}

export const useMobileWhatsappSimulator = () => {
  const [searchParams] = useSearchParams();
  const localhostPort = searchParams.get('port');
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [customer, setCustomer] = useState<CustomerSearchResponse | null>(null);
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
  const chatId = useAppSelector(getChatId);
  const channelId = useAppSelector(getCurrentChannelId);
  const messages = useAppSelector(
    getChannelMessages(chatId || '')
  ) as MessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const gotCustomerDetails = useAppSelector(getGotCustomerDetails);

  // const [getCustomerDetailsReq, getCustomerDetailsRes] =
  //   useLazySearchCustomerQuery();

  useMessageListCore({ channelId });
  usePubnubListener();

  const zotokMockApiCall = (req: SendWhatsappMessageRequest) => {
    const baseUrl = localhostPort
      ? `http://localhost:${localhostPort}`
      : `${getConfigValue('API_ENDPOINT')}${localhostPort ? '' : 'hub'}`;
    const url = `${baseUrl}/bot/api/v1/zotok-mock`;
    axiosWithAuth.post(url, req.body, {
      params: req.params,
    });
  };

  const initChatApiCall = (message: string) => {
    const params = new URLSearchParams();
    if (chatId) {
      params.set('chatId', chatId);
    }
    if (workspaceId) {
      params.set('sellerWorkspaceId', workspaceId);
    }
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
          if (response?.data?.data) {
            console.log('test: chatId: ', chatId ?? response.data.chatId ?? '');
            const incomingMessage: MessageEnvelope = {
              channel: chatId ?? response.data.chatId ?? '',
              timetoken: Date.now() + '0000',
              message: {
                sId: workspaceId ?? '',
                _id: uuidv4(),
                type: response?.data?.data?.[0].type ?? MessageType.TEXT,
                text: response?.data?.data?.[0].text?.body ?? '',
              },
            };
            console.log('test: incomingMessage: ', incomingMessage);
            dispatch(upsertMessage(incomingMessage));
          }
          if (response?.data?.customer) {
            dispatch(updateGotCustomerDetails(true));
            dispatch(updateCustomer(response?.data?.customer));
          }
        }
        console.log('test: response: ', response);
        console.log('test: init chat cookie: ', document.cookie);
        console.log('test: init chat response: ', response.data);
      });
  };

  const chatApiCall = (message: string) => {
    const params = new URLSearchParams();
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
    axiosWithAuth
      .post(url, {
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
                      id: uuidv4(),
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
      })
      .then((response) => {
        if (response?.data) {
          dispatch(updateShowTypingIndicator(false));
          typingTimeoutRef.current = null;
        }
      });
  };

  const publishChatMessage = (message: string) => {
    gotCustomerDetails ? chatApiCall(message) : initChatApiCall(message);
  };

  const publishWhatsappMessage = async ({
    name,
    customerPhone,
    text,
    type = 'text',
    intent,
    reaction,
    replyText,
    contextId,
    passContextId = true,
    _id = `campaign-jtbd-${uuidv4()}`,
  }: PublishWhatsapp) => {
    zotokMockApiCall({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        object: 'whatsapp_business_account',
        entry: [
          {
            id: '518047538061874',
            changes: [
              {
                field: 'messages',
                value: {
                  messaging_product: 'whatsapp',
                  metadata: {
                    display_phone_number:
                      workspace?.user?.mobile?.slice(1) ?? '',
                    phone_number_id: '482675131604344',
                    workspace_id: workspaceId,
                  },
                  contacts: [
                    {
                      profile: { name },
                      wa_id: customerPhone,
                    },
                  ],
                  messages: [
                    {
                      from: customerPhone,
                      id: _id,
                      timestamp: `${Math.floor(Date.now() / 1000)}`,
                      type: type,
                      ...(contextId
                        ? {
                            context: {
                              ...(passContextId ? { id: contextId } : {}),
                              ...(type === 'reaction'
                                ? { text: replyText }
                                : {}),
                            },
                          }
                        : {}),
                      ...(text ? { text: { body: text } } : {}),
                      ...(type === 'reaction'
                        ? {
                            reaction: {
                              message_id: contextId,
                              emoji: reaction,
                            },
                          }
                        : {}),
                      ...(intent ? { intent: intent } : {}),
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
    });
  };

  // const { getChannelDetailsByCustomer } = useGetChannelDetails({
  //   onSuccess: (data) => {
  //     // dispatch(updateCurrentChannel(data?.id || ''));
  //   },
  // });

  const groupedMessages: (string | MessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    const msgs: (string | MessageEnvelope)[] = Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        (msgList as MessageEnvelope[]).some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
        const temp = (v as MessageEnvelope[]).filter(
          (item) => item.message.type !== MessageType.CHANNEL_UPDATE
        );
        if (temp.length > 0) {
          acc.push(...(v as MessageEnvelope[]));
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
    // publishWhatsappMessage({
    //   name: customer?.name || '',
    //   customerPhone: customer?.telephone?.slice(1) || '',
    //   text: quickReply,
    //   contextId: msgId,
    // });
    publishChatMessage(quickReply);
    setMsgId('');
    setQuickReply('');
    onCloseMenu();
  };

  const onSendWelcomeMenuOption = () => {
    // publishWhatsappMessage({
    //   name: customer?.name || '',
    //   customerPhone: customer?.telephone?.slice(1) || '',
    //   text: quickReply,
    //   intent: 'trial',
    // });
    publishChatMessage(quickReply);
    setQuickReply('');
    onCloseWelcomeMenu();
  };

  const publishQuickReply = (contextId: string, text: string) => {
    // publishWhatsappMessage({
    //   name: customer?.name || '',
    //   customerPhone: customer?.telephone?.slice(1) || '',
    //   text: text,
    //   contextId: contextId,
    // });
    publishChatMessage(text);
  };

  const changeToZonoMoneySimulator = (url: string) => {
    const separator = url.includes('?') ? '&' : '?';
    setZonoMoneyUrl(`${url}${separator}isSimulation=true`);
    setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
  };

  const publishReaction = (
    contextId: string,
    reaction: string,
    replyText: string
  ) => {
    if (reaction === '👍') {
      dispatch(updateFeedbackGoodCount());
    } else if (reaction === '👎') {
      dispatch(updateFeedbackBadCount());
    }
    publishWhatsappMessage({
      name: customer?.name || '',
      customerPhone: customer?.telephone?.slice(1) || '',
      type: 'reaction',
      intent: 'trial',
      contextId: contextId,
      reaction: reaction,
      replyText: replyText,
      passContextId: false,
    });
  };

  const updateReduxStateForMessage = (rFor?: string): string => {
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
      const msgUUID = updateReduxStateForMessage(replyData && replyData?.msgId);
      // publishWhatsappMessage({
      //   name: customer?.name || '',
      //   customerPhone: customer?.telephone?.slice(1) || '',
      //   text: msgText.trim(),
      //   intent: 'trial',
      //   _id: msgUUID,
      //   ...(replyData ? { contextId: replyData?.msgId } : {}),
      // });
      publishChatMessage(msgText.trim());
      setReplyData(null);
      setMsgText('');
      scrollToBottom();

      // Clear any existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set typing indicator to true
      dispatch(updateShowTypingIndicator(true));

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
    key: string;
    msgId: string;
    replyForMessage: MessageEnvelope;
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
    if (workspaceId) initChatApiCall('Hi');
  }, [workspaceId]);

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

  return {
    changeToZonoMoneySimulator,
    chatContainerRef,
    clickOnReplyMessage,
    closeReplyToMessage,
    containerRef,
    firmName: workspace?.spaceName || '',
    groupedMessages,
    handleKeyDown,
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
    publishQuickReply,
    publishReaction,
    replyData,
    scrollToItem,
    sendSampleQuestion,
    sendWhatsappMessage,
    setMsgText,
    setSimulatorScreen,
    simulatorScreen,
    quickReply,
    zonoMoneyUrl,
  };
};
