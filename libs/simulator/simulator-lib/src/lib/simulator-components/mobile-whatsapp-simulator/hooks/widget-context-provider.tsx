import { v4 as uuidv4 } from 'uuid';
import { CountryObject } from '@zonofi/i18n';
import {
  axiosWithAuth,
  getConfigValue,
  MessageType,
  WidgetMessageEnvelope,
} from '@zonofi/simulator-common';
import { ReplyData, SimulatorScreenEnum } from '../../../common/interface';
import { ChatWidgetThemeModel } from '@zonofi/simulator-store/chat-widget-theme/model';
import {
  createContext,
  MutableRefObject,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  dispatch,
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
import axios from 'axios';
import { isEmpty } from 'lodash';
import {
  groupMessagesByDay,
  usePubnubListener,
} from '@zonofi/simulator-chats-common';

interface WidgetContextType {
  changeToZonoMoneySimulator: (url: string) => void;
  chatContainerRef: MutableRefObject<HTMLDivElement | null>;
  closeCountriesDrawer: () => void;
  containerRef: MutableRefObject<HTMLDivElement | null>;
  countryDrawerOpen: boolean;
  firmName: string;
  groupedMessages: (string | WidgetMessageEnvelope)[];
  handleKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  hideInput: boolean;
  inputRef: MutableRefObject<HTMLTextAreaElement | null>;
  isUrlLoading: boolean;
  menuItems: any[];
  msgText: string;
  onCloseMenu: () => void;
  onMenuClick: (menuItems: any[], msgId: string) => void;
  onMenuItemClick: (quickReply: string) => void;
  onOpenMenu: () => void;
  onSendMenuClick: () => void;
  openCountriesDrawer: () => void;
  openMenu: boolean;
  publishChatMessage: (message: string, contextId?: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  replyData: ReplyData;
  selectedCountry: CountryObject;
  sendWhatsappMessage: () => void;
  setMsgText: (text: string) => void;
  setSelectedCountry: (country: CountryObject) => void;
  setSimulatorScreen: (screen: SimulatorScreenEnum) => void;
  simulatorScreen: SimulatorScreenEnum;
  simulatorUrlDomain: string;
  quickReply: string;
  zonoMoneyUrl: string;
  chatWidgetTheme: ChatWidgetThemeModel;
}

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

export const WidgetContext = createContext<WidgetContextType | undefined>(
  undefined
);

export const WidgetContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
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
  const [replyData, setReplyData] = useState<ReplyData | null>(null);
  const [zonoMoneyUrl, setZonoMoneyUrl] = useState<string>('');
  const [simulatorScreen, setSimulatorScreen] = useState<SimulatorScreenEnum>(
    SimulatorScreenEnum.WHATSAPP
  );
  const [workspaceDetails, setWorkspaceDetails] = useState<any>(null);
  const [hideInput, setHideInput] = useState<boolean>(false);
  const [countryDrawerOpen, setCountryDrawerOpen] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>({
    name: 'India',
    flag: '🇮🇳',
    code: 'IN',
    dial_code: '+91',
    currency_code: 'INR',
    time_zones: ['Asia/Kolkata'],
  });
  const [isUrlLoading, setIsUrlLoading] = useState<boolean>(false);
  const [simulatorUrlDomain, setSimulatorUrlDomain] = useState<string>('');
  const chatId = useAppSelector(getChatId);
  const typebotCustomerId = useAppSelector(getTypebotCustomerId);
  const typebotId = useAppSelector(getTypebotId);
  const messages = useAppSelector(getAllMessages) as WidgetMessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const gotCustomerDetails = useAppSelector(getGotCustomerDetails);
  const chatWidgetTheme = useAppSelector(getChatWidgetTheme);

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
    if (workspaceId) {
      params.set('sellerWorkspaceId', workspaceId);
    }
    setHideInput(false);
    updateReduxStateForMessage(message);
    const queryParams = params.toString() ? `?${params.toString()}` : '';
    const baseUrl = localhostPort
      ? `http://localhost:${localhostPort}`
      : `${getConfigValue('API_ENDPOINT')}${localhostPort ? '' : 'hub'}`;
    const url = `${baseUrl}/bot/api/v1/chat/${typebotId}/preview${queryParams}`;
    axios
      .post(url, {
        message: message.startsWith('+') ? message.slice(1, 20) : message,
      })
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
              const { type, ...templateWithoutType } = message?.template ?? {};
              const incomingMessage: WidgetMessageEnvelope = {
                channel: channel,
                timetoken: Date.now() + '0000',
                message: {
                  sId: workspaceId ?? '',
                  _id: message?.id ?? uuidv4(),
                  ...(message?.text?.body && {
                    text: message.text?.body,
                    type: MessageType.TEXT,
                  }),
                  template: templateWithoutType,
                  type: type ?? MessageType.TEXT,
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
    setQuickReply('');
    setMsgId('');
    setOpenMenu(false);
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
    onCloseMenu();
  };

  const publishQuickReply = (contextId: string, text: string) => {
    publishChatMessage(text);
  };

  const changeToZonoMoneySimulator = async (url: string) => {
    setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
    setIsUrlLoading(true);

    try {
      let finalUrl = url;

      if (url.includes('short')) {
        try {
          // Try HEAD first
          const response = await fetch(url, {
            method: 'HEAD',
            redirect: 'follow',
          });
          if (response.url) finalUrl = response.url;
        } catch (headError) {
          console.warn('HEAD request failed, trying GET...', headError);

          // Fallback to GET (still may be blocked, but works more often)
          try {
            const response = await fetch(url, {
              method: 'GET',
              redirect: 'follow',
            });
            if (response.url) finalUrl = response.url;
          } catch (getError) {
            console.error('Both HEAD and GET failed. Using short URL.');
          }
        }
      }

      const domain = new URL(finalUrl).hostname;
      setSimulatorUrlDomain(domain);
      const allowedDomains = ['mobile-qa.zotok.ai', 'mobile.zotok.ai'];

      if (allowedDomains.some((d) => domain.includes(d))) {
        const separator = finalUrl.includes('?') ? '&' : '?';
        const params = new URLSearchParams({
          isSimulation: 'true',
          hideTour: 'true',
        });
        finalUrl += separator + params.toString();
      }
      setIsUrlLoading(false);
      setZonoMoneyUrl(finalUrl);
    } catch (err) {
      console.error('Error resolving short URL:', err);
      setZonoMoneyUrl(url);
      setIsUrlLoading(false);
      setSimulatorUrlDomain('mobile.zotok.ai');
    }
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

  const openCountriesDrawer = () => {
    setCountryDrawerOpen(true);
  };

  const closeCountriesDrawer = () => {
    setCountryDrawerOpen(false);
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
      if (
        event.data.type === 'INIT_PARAMS' &&
        event.data.source === 'launcher-script'
      ) {
        const { config: receivedConfig } = event.data.params;

        dispatch(updateTheme({ branding: receivedConfig.branding }));
        setWorkspaceDetails(receivedConfig?.workspaceDetails ?? null);
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <WidgetContext.Provider
      value={{
        changeToZonoMoneySimulator,
        chatContainerRef,
        closeCountriesDrawer,
        containerRef,
        countryDrawerOpen,
        firmName: workspaceDetails?.spaceName || 'Zotok',
        groupedMessages,
        handleKeyDown,
        hideInput,
        inputRef,
        isUrlLoading,
        menuItems,
        msgText,
        onCloseMenu,
        onMenuClick,
        onMenuItemClick,
        onOpenMenu,
        onSendMenuClick,
        openCountriesDrawer,
        openMenu,
        publishChatMessage,
        publishQuickReply,
        replyData,
        selectedCountry,
        sendWhatsappMessage,
        setMsgText,
        setSelectedCountry,
        setSimulatorScreen,
        simulatorScreen,
        simulatorUrlDomain,
        quickReply,
        zonoMoneyUrl,
        chatWidgetTheme,
      }}
    >
      {children}
    </WidgetContext.Provider>
  );
};

export const useWidgetContext = (): WidgetContextType => {
  const context = useContext(WidgetContext);
  if (!context) {
    throw new Error(
      'useWidgetContext must be used within a WidgetContextProvider'
    );
  }
  return context;
};
