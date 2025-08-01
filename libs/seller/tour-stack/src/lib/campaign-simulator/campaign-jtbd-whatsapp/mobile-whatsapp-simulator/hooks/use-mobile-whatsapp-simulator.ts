import {
  groupMessagesByDay,
  useGetChannelDetails,
  usePublishMessage,
} from '@zonofi/chats-common';
import { MessageEnvelope, MessageType } from '@zonofi/common';
import {
  CustomerSearchResponse,
  getChannelMessages,
  getWorkspace,
  useAppSelector,
  useCreateTrialCampaignMutation,
  useGetAllCampaignsMutation,
  useLazyGetCampaignCustomersQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MenuItem } from '../../../common/interface';

export const useMobileWhatsappSimulator = () => {
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [channelId, setChannelId] = useState<string>('');
  const [customer, setCustomer] = useState<CustomerSearchResponse | null>(null);
  const [msgText, setMsgText] = useState<string>('');
  const [quickReply, setQuickReply] = useState<string>('');
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [msgId, setMsgId] = useState<string>('');
  const [foundCampaign, setFoundCampaign] = useState<boolean>(false);
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const [getCampaignsListReq, getCampaignsListRes] =
    useGetAllCampaignsMutation();
  const [getCampaignCustomersReq, getCampaignCustomersRes] =
    useLazyGetCampaignCustomersQuery();
  const [getCustomerDetailsReq, getCustomerDetailsRes] =
    useLazySearchCustomerQuery();
  const [createTrialCampaignReq, createTrialCampaignRes] =
    useCreateTrialCampaignMutation();
  const { publishWhatsappMessage } = usePublishMessage();

  const { channelDetails, getChannelDetailsByCustomer } = useGetChannelDetails(
    {}
  );

  const textLines = useMemo(() => {
    if (!msgText) return false;
    return msgText.includes('\n') || msgText.length > 35;
  }, [msgText]);

  const chatInputBorderRadius = useMemo(
    () => (textLines ? '12px' : '50px'),
    [textLines]
  );

  const createTrialCampaign = () => {
    createTrialCampaignReq({
      params: {
        sellerWorkspaceId: workspace?.id,
      },
    });
  };

  const getCampaignCustomers = (id: string) => {
    getCampaignCustomersReq({
      id: id,
      workspaceId: workspace?.id,
      sellerWorkspaceId: workspace?.id,
      pageNo: 1,
      pageSize: 20,
    });
  };

  const groupedMessages: (string | MessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    const msgs: (string | MessageEnvelope)[] = Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        msgList.some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
        const temp = v.filter(
          (item) => item.message.type !== MessageType.CHANNEL_UPDATE
        );
        if (temp.length > 0) {
          acc.push(...v);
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

  const onMenuClick = (menuItems: MenuItem[], msgId: string) => {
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

  const publishQuickReply = (contextId: string, text: string) => {
    publishWhatsappMessage({
      name: customer?.name || '',
      customerPhone: customer?.telephone?.slice(1) || '',
      text: text,
      contextId: contextId,
    });
  };

  const sendWhatsappMessage = () => {
    if (!isEmpty(msgText.trim())) {
      publishWhatsappMessage({
        name: customer?.name || '',
        customerPhone: customer?.telephone?.slice(1) || '',
        text: msgText.trim(),
      });
      setMsgText('');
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

  useEffect(() => {
    getCampaignsListReq({
      workspaceId: workspace?.id,
      sellerWorkspaceId: workspace?.id,
      body: {},
    });
  }, []);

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
    if (getCampaignCustomersRes?.isSuccess && getCampaignCustomersRes?.data) {
      const data = getCampaignCustomersRes?.data?.data;
      const customerId = data?.customers?.[0]?.inviteId ?? '';

      getCustomerDetailsReq({
        workspaceId: workspace?.id,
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
    if (channelDetails) {
      setChannelId(channelDetails?.id);
    }
  }, [channelDetails]);

  useEffect(() => {
    if (
      createTrialCampaignRes?.isSuccess &&
      createTrialCampaignRes?.data?.statusCode === 201
    ) {
      getCampaignCustomers(createTrialCampaignRes?.data?.id);
    }
  }, [createTrialCampaignRes]);

  useEffect(() => {
    if (foundCampaign) return;

    const hasCampaign = groupedMessages.some(
      (item) => typeof item !== 'string' && item?.message?.data?.campaign
    );

    if (!hasCampaign) {
      createTrialCampaign();
      setFoundCampaign(true);
    }
  }, [foundCampaign, groupedMessages]);

  useEffect(() => {
    scrollToBottom();
    console.log('test: groupedMessages: ', groupedMessages);
  }, [groupedMessages]);

  useEffect(() => {
    console.log('test: messages: ', messages);
  }, [messages]);

  return {
    chatContainerRef,
    chatInputBorderRadius,
    containerRef,
    customer,
    firmName: workspace?.spaceName || '',
    groupedMessages,
    handleKeyDown,
    menuItems,
    msgText,
    onCloseMenu,
    onMenuClick,
    onMenuItemClick,
    onOpenMenu,
    onSendMenuClick,
    openMenu,
    publishQuickReply,
    publishWhatsappMessage,
    scrollToBottom,
    sendWhatsappMessage,
    setMenuItems,
    setMsgText,
    quickReply,
  };
};
