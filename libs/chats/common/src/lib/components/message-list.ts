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
import { useCallback, useEffect, useState } from 'react';
import { getPresignedUrl, groupMessagesByDay } from '../functions';
import { usePrevious, useSetMessageStatus } from '../hooks';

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
}

export const useMessageListCore = ({
  channelId,
  isZoey = false,
}: MessageListCoreProps) => {
  const pubnub = usePubNub();
  const { setMessageDelivered } = useSetMessageStatus();

  const goToBottom = useAppSelector(getIsScrollToBottom);
  const prevChannelId = usePrevious(channelId);
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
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

  const fetchHistory = () => {
    if (paginationEnd) return Promise.resolve();
    setFetchingMessages(true);
    try {
      const options = {
        channels: [channelId],
        count: 25,
        start: (messages?.[0]?.timetoken as number) || undefined,
        includeMessageActions: true,
      };

      return pubnub
        .fetchMessages(options)
        .then((response: ProperFetchMessagesResponse) => {
          console.log('response => ', response);
          setFetchingMessages(true);
          return Promise.all(
            (response?.channels[channelId] || []).map((m) => {
              setMessageDelivered(m);
              return updateMediaUrl(m);
            }) as unknown as MessageEnvelope[]
          ).then((newMessages: MessageEnvelope[]) => {
            const allMessages = [
              ...messages,
              ...newMessages.filter((m) => (isZoey ? m.message?.isZoey : true)),
            ].sort((a, b) => (a.timetoken as number) - (b.timetoken as number));
            setMessages(allMessages);
            setPaginationEnd(
              !response.more &&
                (!allMessages.length || newMessages.length !== 25)
            );
          });
        });

      // const response = (await pubnub.fetchMessages(
      //   options
      // )) as ProperFetchMessagesResponse;
      // const newMessages = await Promise.all(
      //   (response?.channels[channelId] || []).map((m) => {
      //     setMessageDelivered(m);
      //     return updateMediaUrl(m);
      //   }) as unknown as MessageEnvelope[]
      // );
      // const allMessages = [
      //   ...messages,
      //   ...newMessages.filter((m) => (isZoey ? m.message?.isZoey : true)),
      // ].sort((a, b) => (a.timetoken as number) - (b.timetoken as number));
      // setMessages(allMessages);
      // setPaginationEnd(
      //   !response.more && (!allMessages.length || newMessages.length !== 25)
      // );
    } catch (error) {
      console.error(error);
      Promise.reject(error);
    } finally {
      setFetchingMessages(false);
    }
  };

  useEffect(() => {
    if (!pubnub || !channelId) return;
    if (channelId === prevChannelId) return;
    if (!initMessagesLoaded[channelId]) {
      fetchHistory()
        ?.then(() => {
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
    messages: groupMessagesByDay(messages),
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
    hasNewMessages: (prevMessages?.length || 0) !== messages.length,
    goToBottom,
    toBottom,
  };
};
