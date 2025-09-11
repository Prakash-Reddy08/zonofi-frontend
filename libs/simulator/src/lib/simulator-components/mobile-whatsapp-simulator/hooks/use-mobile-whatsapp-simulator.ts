import { v4 as uuidv4 } from 'uuid';
import { groupMessagesByDay } from '@zonofi/chats-common/functions/group-messages-by-day';
import { useGetChannelDetails } from '@zonofi/chats-common/hooks/get-channel-details';
import { usePublishMessage } from '@zonofi/chats-common/hooks/publish-message';
import { MessageEnvelope } from '@zonofi/common/schema/message/inferface';
import { MessageType } from '@zonofi/common/schema/message/enum';
import {
  CustomerSearchResponse,
  dispatch,
  getChannelMessages,
  getCurrentChannelId,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
  updateShowTypingIndicator,
  upsertMessage,
  getUserId,
  updateFeedbackGoodCount,
  updateFeedbackBadCount,
  updateLocalhostPort,
  getSimulatorInviteId,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useMessageListCore } from '@zonofi/chats-common/components/message-list';
import { usePubnubListener } from '@zonofi/chats-common/hooks/pubnub-listener';
import { useSearchParams } from 'react-router-dom';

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
  const channelId = useAppSelector(getCurrentChannelId);
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);
  const simulatorInviteId = useAppSelector(getSimulatorInviteId);
  const userId = useAppSelector(getUserId);
  const [getCustomerDetailsReq, getCustomerDetailsRes] =
    useLazySearchCustomerQuery();
  const { publishWhatsappMessage } = usePublishMessage();

  useMessageListCore({ channelId });
  usePubnubListener();

  const { getChannelDetailsByCustomer } = useGetChannelDetails({
    onSuccess: (data) => {
      // dispatch(updateCurrentChannel(data?.id || ''));
    },
  });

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
    publishWhatsappMessage({
      name: customer?.name || '',
      customerPhone: customer?.telephone?.slice(1) || '',
      text: quickReply,
      contextId: msgId,
    });
    setMsgId('');
    setQuickReply('');
    onCloseMenu();
  };

  const onSendWelcomeMenuOption = () => {
    publishWhatsappMessage({
      name: customer?.name || '',
      customerPhone: customer?.telephone?.slice(1) || '',
      text: quickReply,
      intent: 'trial',
    });
    setQuickReply('');
    onCloseWelcomeMenu();
  };

  const publishQuickReply = (contextId: string, text: string) => {
    publishWhatsappMessage({
      name: customer?.name || '',
      customerPhone: customer?.telephone?.slice(1) || '',
      text: text,
      contextId: contextId,
    });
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

  const updateReduxStateForMessage = (): string => {
    const msgUUID = uuidv4();
    const msg = {
      channel: channelId,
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
      const msgUUID = updateReduxStateForMessage();
      publishWhatsappMessage({
        name: customer?.name || '',
        customerPhone: customer?.telephone?.slice(1) || '',
        text: msgText.trim(),
        intent: 'trial',
        _id: msgUUID,
      });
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

  const sendSampleQuestion = (val: string) => {
    setMsgText(val);
    inputRef?.current?.focus();
  };

  useEffect(() => {
    if (simulatorInviteId && workspaceId) {
      getCustomerDetailsReq({
        workspaceId: workspaceId,
        inviteId: simulatorInviteId,
        includeCFA: false,
        includeInactive: false,
      });
    }
  }, [simulatorInviteId, workspaceId]);

  useEffect(() => {
    if (getCustomerDetailsRes?.isSuccess) {
      setCustomer(getCustomerDetailsRes?.data);
      getChannelDetailsByCustomer(
        getCustomerDetailsRes?.data?.inviteId ?? '',
        'C'
      );
      if (localhostPort) {
        dispatch(updateLocalhostPort(localhostPort));
      }
    }
  }, [getCustomerDetailsRes, localhostPort]);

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
    chatContainerRef,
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
    sendSampleQuestion,
    sendWhatsappMessage,
    setMsgText,
    quickReply,
  };
};
