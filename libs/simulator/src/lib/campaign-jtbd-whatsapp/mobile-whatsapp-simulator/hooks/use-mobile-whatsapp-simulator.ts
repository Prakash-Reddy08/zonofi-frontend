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
  updateCurrentChannel,
  useAppSelector,
  useCreateTrialCampaignMutation,
  useGetAllCampaignsMutation,
  useLazyGetCampaignCustomersQuery,
  useLazySearchCustomerQuery,
  updateShowTypingIndicator,
  upsertMessage,
  getUserId,
  updateFeedbackGoodCount,
  updateFeedbackBadCount,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useMessageListCore } from '@zonofi/chats-common/components/message-list';
import { usePubnubListener } from '@zonofi/chats-common/hooks/pubnub-listener';

export const useMobileWhatsappSimulator = () => {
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
  const userId = useAppSelector(getUserId);
  const [getCampaignsListReq, getCampaignsListRes] =
    useGetAllCampaignsMutation();
  const [getCampaignCustomersReq, getCampaignCustomersRes] =
    useLazyGetCampaignCustomersQuery();
  const [getCustomerDetailsReq, getCustomerDetailsRes] =
    useLazySearchCustomerQuery();
  const [createTrialCampaignReq, createTrialCampaignRes] =
    useCreateTrialCampaignMutation();
  const { publishWhatsappMessage } = usePublishMessage();

  useMessageListCore({ channelId });
  usePubnubListener();

  const { getChannelDetailsByCustomer } = useGetChannelDetails({
    onSuccess: (data) => {
      // dispatch(updateCurrentChannel(data?.id || ''));
    },
  });

  const createTrialCampaign = () => {
    createTrialCampaignReq({
      params: {
        sellerWorkspaceId: workspaceId,
        doPublish: false,
      },
    });
  };

  const getCampaignCustomers = (id: string) => {
    getCampaignCustomersReq({
      id: id,
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      pageNo: 1,
      pageSize: 20,
    });
  };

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
      uuid: userId,
      timetoken: Date.now() + '0000',
    };
    dispatch(upsertMessage({ msg }));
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

  const getCampaignsList = () => {
    getCampaignsListReq({
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      body: {},
    });
  };

  useEffect(() => {
    getCampaignsList();
  }, [workspaceId]);

  useEffect(() => {
    if (getCampaignsListRes?.isSuccess && getCampaignsListRes?.data) {
      const data = getCampaignsListRes?.data?.data || [];
      const trialCampaign = data?.find(
        (item) => item?.name === 'Trial Campaign'
      );
      if (trialCampaign) {
        getCampaignCustomers(trialCampaign?.id ?? '');
      } else {
        createTrialCampaign();
      }
    }
  }, [getCampaignsListRes]);

  useEffect(() => {
    if (
      getCampaignCustomersRes?.isSuccess &&
      getCampaignCustomersRes?.data?.data?.customers?.length === 0
    ) {
      const data = getCampaignCustomersRes?.data?.data;
      const isCustomerExists = data?.customers?.length > 0;
      if (!isCustomerExists) {
        createTrialCampaign();
      }
    } else if (
      getCampaignCustomersRes?.isSuccess &&
      getCampaignCustomersRes?.data
    ) {
      const data = getCampaignCustomersRes?.data?.data;
      const customerId = data?.customers?.[0]?.inviteId ?? '';

      getCustomerDetailsReq({
        workspaceId: workspaceId,
        inviteId: customerId,
        includeCFA: false,
        includeInactive: false,
      });
    }
  }, [getCampaignCustomersRes]);

  useEffect(() => {
    if (getCustomerDetailsRes?.isSuccess) {
      setCustomer(getCustomerDetailsRes?.data);
      getChannelDetailsByCustomer(
        getCustomerDetailsRes?.data?.inviteId ?? '',
        'C'
      );
    }
  }, [getCustomerDetailsRes]);

  useEffect(() => {
    if (
      createTrialCampaignRes?.isSuccess &&
      createTrialCampaignRes?.data?.statusCode === 201
    ) {
      getCampaignCustomers(createTrialCampaignRes?.data?.id);
    }
  }, [createTrialCampaignRes]);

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
