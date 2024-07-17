// import { Media, MessageEnvelope, MessagePayload } from '@zonofi/common';
import { setMessageDelivered, usePrevious } from '@zonofi/pubnub-common';
import {
  getCurrentChannel,
  getCurrentChannelMessages,
  getUserData,
  getZoeyChannel,
  store,
  useAppSelector,
  getCurrentChannelPagination,
  updateMessagesByChannelId,
  dispatch,
  updateChannelPagination,
  MessageEnvelope,
  MessagePayload,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { FetchMessagesResponse } from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useState } from 'react';
import { getPresignedUrl } from '../functions';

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
  isZoey: boolean;
}

export const useMessageListCore = ({
  isZoey = false,
}: MessageListCoreProps) => {
  const pubnub = usePubNub();

  const user = getUserData(store.getState());
  const userId = user?.id;
  const channel = useAppSelector(getCurrentChannel);

  const zoeyChannel = useAppSelector(getZoeyChannel) || `${userId}_inbound_v1`;
  const channelId = isZoey ? zoeyChannel : channel?.id;
  const prevChannelId = usePrevious(channelId);
  const messages = useAppSelector(
    getCurrentChannelMessages(channelId)
  ) as MessageEnvelope[];
  const setMessages = useCallback(
    (messages: MessageEnvelope[]) => {
      dispatch(updateMessagesByChannelId({ channelId, messages }));
    },
    [channel]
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
    [channel]
  );

  const [scrolledBottom, setScrolledBottom] = useState(true);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [initMessagesLoaded, setInitMessagesLoaded] = useState<
    Record<string, boolean>
  >({});
  const [fetchingMessages, setFetchingMessages] = useState(false);

  const updateMediaUrl = useCallback(async (envelope: MessageEnvelope) => {
    const message = envelope?.message as unknown as MessagePayload;
    if (message?.media?.length) {
      const { media = [] } = message || {};
      try {
        const filePromises = media.map(async (file) => {
          const { path, cUrl, cntType, name } = file;
          if (path || cUrl) return file;
          const presignedUrl = await getPresignedUrl(
            envelope?.channel,
            message?._id,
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
          if (
            isUndefined(
              m.actions?.['status']?.['delivered'].find(
                (x) => x.uuid === userId
              )
            )
          )
            setMessageDelivered(pubnub, m);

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
    if (messages.length === 0) {
      fetchHistory()
        .then(() => {
          setInitMessagesLoaded((curr) => ({ ...curr, [channelId]: true }));
        })
        .catch((e) => console.error(e));
    }
  }, [channelId, initMessagesLoaded, messages.length, prevChannelId]);

  return {
    channelId,
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    messages,
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
  };
};
