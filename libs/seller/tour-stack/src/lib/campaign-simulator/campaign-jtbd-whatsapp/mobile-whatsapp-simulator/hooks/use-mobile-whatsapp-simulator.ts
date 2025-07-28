import {
  groupMessagesByDay,
  useGetChannelDetails,
  usePublishMessage,
} from '@zonofi/chats-common';
import { MessageEnvelope, MessageType } from '@zonofi/common';
import {
  CustomerData,
  // CustomerSearchResponse,
  getChannelMessages,
  getWorkspace,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
  // useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MenuItem } from '../../../common/interface';

export const useMobileWhatsappSimulator = () => {
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [channelId, setChannelId] = useState<string>('');
  // const customerId = 'd8d23c13-38e4-453d-9f61-025daf3b9497';
  const [customer, setCustomer] = useState<CustomerData | null>(null);
  const [msgText, setMsgText] = useState<string>('');
  const [quickReply, setQuickReply] = useState<string>('');
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [msgId, setMsgId] = useState<string>('');
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const [getCustomersApiReq, getCustomersApiRes] =
    useLazyGetCustomerListSearchQuery();
  // const [getCustomerDetailsReq, getCustomerDetailsRes] =
  //   useLazySearchCustomerQuery();
  const { publishWhatsappMessage } = usePublishMessage();

  const { channelDetails, getChannelDetailsByCustomer } = useGetChannelDetails(
    {}
  );

  const textLines = useMemo(() => {
    if (!msgText) return 1;
    return msgText.split('\n').length;
  }, [msgText]);

  const chatInputBorderRadius = useMemo(
    () => (textLines === 1 ? '50px' : '12px'),
    [textLines]
  );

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
      customerPhone: customer?.mobile?.slice(1) || '',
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
      customerPhone: customer?.mobile?.slice(1) || '',
      text: text,
      contextId: contextId,
    });
  };

  const sendWhatsappMessage = () => {
    if (!isEmpty(msgText.trim())) {
      publishWhatsappMessage({
        name: customer?.name || '',
        customerPhone: customer?.mobile?.slice(1) || '',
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
    getCustomersApiReq({
      workspaceId: workspace?.id,
    });
    // getCustomerDetailsReq({
    //   workspaceId: workspace?.id,
    //   inviteId: customerId,
    //   includeCFA: false,
    //   includeInactive: false,
    // });
  }, []);

  useEffect(() => {
    if (getCustomersApiRes?.isSuccess) {
      const customer = getCustomersApiRes?.data?.customers?.[0];
      setCustomer(customer ?? null);
      getChannelDetailsByCustomer(customer?.id ?? '', 'C');
    }
  }, [getCustomersApiRes]);

  // useEffect(() => {
  //   if (getCustomerDetailsRes?.isSuccess) {
  //     setCustomer(getCustomerDetailsRes?.data);
  //     getChannelDetailsByCustomer(
  //       getCustomerDetailsRes?.data?.inviteId ?? '',
  //       'C'
  //     );
  //   }
  // }, [getCustomerDetailsRes]);

  useEffect(() => {
    if (channelDetails) {
      setChannelId(channelDetails?.id);
    }
  }, [channelDetails]);

  useEffect(() => {
    scrollToBottom();
  }, [groupedMessages]);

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
