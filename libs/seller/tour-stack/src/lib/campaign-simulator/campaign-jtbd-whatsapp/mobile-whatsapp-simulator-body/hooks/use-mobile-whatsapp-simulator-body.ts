import { groupMessagesByDay, usePublishMessage } from '@zonofi/chats-common';
import {
  CustomerSearchResponse,
  getChannelMessages,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MenuItem } from '../../../common/interface';
import { MessageEnvelope, MessageType } from '@zonofi/common';
import { isEmpty } from 'lodash';
import { useCampaignSimulator } from './use-campaign-simulator';

interface useMobileWhatsappSimulatorBodyProps {
  customer: CustomerSearchResponse | null;
  setContentIndex: (val: number) => void;
  setCustomer: (val: CustomerSearchResponse) => void;
}

export const useMobileWhatsappSimulatorBody = ({
  customer,
  setContentIndex,
  setCustomer,
}: useMobileWhatsappSimulatorBodyProps) => {
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const [channelId, setChannelId] = useState<string>('');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [msgId, setMsgId] = useState<string>('');
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [quickReply, setQuickReply] = useState<string>('');
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
  const { publishWhatsappMessage } = usePublishMessage();

  useCampaignSimulator({ setChannelId, setCustomer });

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

  const onOpenMenu = () => {
    setOpenMenu(true);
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

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (messages) {
      if (
        messages[messages?.length - 1]?.message?.template?.action?.parameters
          ?.display_text === 'Order Now'
      ) {
        setContentIndex(2);
      }
    }
    console.log('test: messages: ', messages);
  }, [messages]);

  useEffect(() => {
    scrollToBottom();
    console.log('test: groupedMessages: ', groupedMessages);
  }, [groupedMessages]);

  return {
    chatContainerRef,
    groupedMessages,
    menuItems,
    onMenuClick,
    onMenuItemClick,
    onCloseMenu,
    onSendMenuClick,
    openMenu,
    publishQuickReply,
    scrollToBottom,
    quickReply,
  };
};
