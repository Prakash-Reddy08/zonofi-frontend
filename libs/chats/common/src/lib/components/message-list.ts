import { MessageEnvelope, MessagePayload, MessageType } from '@zonofi/common';
import {
  getChannelMessages,
  useAppSelector,
  getCurrentChannelPagination,
  updateMessagesByChannelId,
  dispatch,
  updateChannelPagination,
  getIsScrollToBottom,
  updateScrollToBottom,
} from '@zonofi/seller-rtk-store';
import { FetchMessagesResponse } from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getPresignedUrl, groupMessagesByDay } from '../functions';
import { usePrevious, useSetMessageStatus } from '../hooks';
import { isEmpty } from 'lodash';

interface ProperFetchMessagesResponse extends FetchMessagesResponse {
  error: boolean;
  error_message: string;
  status: number;
  more?: {
    max: number;
    start: string;
    url: string;
  };
}

interface MessageListCoreProps {
  channelId: string;
  isZoey?: boolean;
  waGroupMessages?: MessageEnvelope[];
  dontShowGroupMessages?: boolean;
}

export const useMessageListCore = ({
  channelId,
  isZoey = false,
  waGroupMessages,
  dontShowGroupMessages
}: MessageListCoreProps) => {
  const pubnub = usePubNub();
  const { setMessageDelivered } = useSetMessageStatus();

  const goToBottom = useAppSelector(getIsScrollToBottom);
  const prevChannelId = usePrevious(channelId);
  const messagesInChannel = useAppSelector(getChannelMessages(channelId)) as MessageEnvelope[];

  const messages = dontShowGroupMessages ? messagesInChannel : waGroupMessages ;

  const prevMessages = usePrevious(messages);
  const setMessages = useCallback(
    (messages: MessageEnvelope[]) => {
      dispatch(updateMessagesByChannelId({ channelId, messages }));
    },
    [channelId]
  );
  const paginationEnd = useAppSelector(getCurrentChannelPagination(channelId));
  const setPaginationEnd = useCallback(
    (value: boolean) => {
      dispatch(
        updateChannelPagination({
          channelId,
          pagination: value,
        })
      );
    },
    [channelId]
  );

  const [scrolledBottom, setScrolledBottom] = useState(true);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [initMessagesLoaded, setInitMessagesLoaded] = useState<
    Record<string, boolean>
  >({});
  const [fetchingMessages, setFetchingMessages] = useState(false);

  const groupedMessages: (string | MessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    const msgs: (string | MessageEnvelope)[] = Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        msgList.some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
        acc.push(...v);
        acc.push(k);
        return acc;
      }, []);
    return msgs;
  }, [messages]);

  const toBottom = () => {
    setUnreadMessages(0);
    setScrolledBottom(true);
    dispatch(updateScrollToBottom(false));
  };

  const updateMediaUrl = useCallback(async (envelope: MessageEnvelope) => {
    const message = envelope?.message as unknown as MessagePayload;
    if (message?.media?.length) {
      const { media = [], type, data } = message || {};
      const channelId = [MessageType.FORWARD, MessageType.ISSUE].includes(type)
        ? data?.channel
        : envelope?.channel;
      const messageId = [MessageType.FORWARD, MessageType.ISSUE].includes(type)
        ? data?.messageId
        : message?._id;
      try {
        const filePromises = media.map(async (file) => {
          const { path, cUrl, cntType, name } = file;
          if (path || cUrl) return file;
          const presignedUrl = await getPresignedUrl(
            channelId,
            messageId,
            { name, cntType },
            'get'
          );
          return { ...file, cUrl: presignedUrl };
        });
        const allFiles = await Promise.all(filePromises);
        message.media = allFiles;
      } catch (error) {
        console.error(error);
        return envelope;
      }
    }
    envelope.message = message;
    return envelope;
  }, []);

  const fetchHistory = async () => {
    if (paginationEnd) return;
    setFetchingMessages(true);
    try {
      const options = {
        channels: [channelId],
        count: 25,
        start: (messages?.[0]?.timetoken as number) || undefined,
        includeMessageActions: true,
      };
      const response = (await pubnub.fetchMessages(
        options
      )) as ProperFetchMessagesResponse;
      const newMessages = await Promise.all(
        (response?.channels[channelId] || []).map((m) => {
          setMessageDelivered(m);
          return updateMediaUrl(m);
        }) as unknown as MessageEnvelope[]
      );
      const allMessages = [
        ...messages,
        ...newMessages.filter((m) => (isZoey ? m.message?.isZoey : true)),
      ].sort((a, b) => (a.timetoken as number) - (b.timetoken as number));
      setMessages(allMessages);
      setPaginationEnd(
        !response.more && (!allMessages.length || newMessages.length !== 25)
      );
    } catch (error) {
      console.error(error);
    } finally {
      setFetchingMessages(false);
    }
  };

  useEffect(() => {
    if (!pubnub || !channelId) return;
    if (channelId === prevChannelId) return;
    if (!initMessagesLoaded[channelId]) {
      fetchHistory()
        .then(() => {
          setInitMessagesLoaded((curr) => ({ ...curr, [channelId]: true }));
        })
        .catch((e) => console.error(e));
    }
  }, [channelId, JSON.stringify(initMessagesLoaded)]);

  useEffect(() => {
    if (!messages?.length || scrolledBottom) return;
    if (messages.length - (prevMessages || [])?.length !== 1) return;
    if (
      Number(messages.slice(-1)[0]?.timetoken) >
      Number(prevMessages?.slice(-1)[0]?.timetoken)
    )
      setUnreadMessages((unread) => unread + 1);
  }, [messages, prevMessages, scrolledBottom]);

  return {
    prevChannelId,
    scrolledBottom,
    setScrolledBottom,
    unreadMessages,
    setUnreadMessages,
    groupedMessages,
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
    hasNewMessages: (prevMessages?.length || 0) !== messages.length,
    goToBottom,
    toBottom,
  };
};
