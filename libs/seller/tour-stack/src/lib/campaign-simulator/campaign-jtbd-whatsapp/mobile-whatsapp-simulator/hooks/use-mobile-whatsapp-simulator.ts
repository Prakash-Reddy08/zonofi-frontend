import { groupMessagesByDay, useGetChannelDetails } from '@zonofi/chats-common';
import { MessageEnvelope, MessageType } from '@zonofi/common';
import {
  CustomerData,
  getChannelMessages,
  getWorkspace,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';

export const useMobileWhatsappSimulator = () => {
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const [channelId, setChannelId] = useState<string>('');
  const [customer, setCustomer] = useState<CustomerData | null>(null);
  const [msgText, setMsgText] = useState<string>('');
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
  const workspace = useAppSelector(getWorkspace);
  const [getCustomersApiReq, getCustomersApiRes] =
    useLazyGetCustomerListSearchQuery();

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
  }, []);

  useEffect(() => {
    if (getCustomersApiRes?.isSuccess) {
      const customer = getCustomersApiRes?.data?.customers?.[0];
      setCustomer(customer ?? null);
      getChannelDetailsByCustomer(customer?.id ?? '', 'C');
    }
  }, [getCustomersApiRes]);

  useEffect(() => {
    if (channelDetails) {
      setChannelId(channelDetails?.id);
    }
  }, [channelDetails]);

  return {
    chatContainerRef,
    chatInputBorderRadius,
    customer,
    firmName: workspace?.spaceName || '',
    groupedMessages,
    msgText,
    scrollToBottom,
    setMsgText,
  };
};
