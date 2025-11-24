import {
  WidgetMessageEnvelope,
  MessagePayload,
} from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import {
  getAllMessages,
  useAppSelector,
  getCurrentChannelPagination,
  updateMessagesByChannelId,
  dispatch,
  updateChannelPagination,
  getIsScrollToBottom,
  getWaGroupMessageBoundries,
  updateScrollToBottom,
  updateScrollToTop,
  getWaGroupDetails,
  getWorkspaceId,
  useLazyGetWaGroupMessagesQuery,
  updateWaGroupMessagesInfo,
  updateWaGroupMessagesLoading,
} from '@zonofi/simulator-store';
import PubNub from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
// import { getPresignedUrl, groupMessagesByDay } from '../functions';
// import { usePrevious, useSetMessageStatus } from '../hooks';
import { isEmpty } from 'lodash';
import { usePrevious } from '../hooks/previous';
import { groupMessagesByDay } from '../functions/group-messages-by-day';
// import { getPresignedUrl } from '../functions/get-presigned-url';

type ProperFetchMessagesResponse = PubNub.History.FetchMessagesResponse & {
  error: boolean;
  error_message: string;
  status: number;
  more?: {
    max: number;
    start: string;
    url: string;
  };
};

interface MessageListCoreProps {
  channelId: string;
  isZoey?: boolean;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
}

export const useMessageListCore = ({
  channelId,
  isZoey = false,
  listRefGroupMessages,
}: MessageListCoreProps) => {
  const pubnub = usePubNub();
  // const { setMessageDelivered } = useSetMessageStatus();

  const [getWaGroupMessages, getWaGroupMessagesResponse] =
    useLazyGetWaGroupMessagesQuery();

  const goToBottom = useAppSelector(getIsScrollToBottom);
  const prevChannelId = usePrevious(channelId);
  const messages = useAppSelector(getAllMessages) as WidgetMessageEnvelope[];

  const workspaceId = useAppSelector(getWorkspaceId);

  const { sessionId, messageId, timestamp } = useAppSelector(getWaGroupDetails);
  const { topMessageTimestamp, bottomMessageTimestamp } = useAppSelector(
    getWaGroupMessageBoundries
  );

  const prevMessages = usePrevious(messages);
  const setMessages = useCallback(
    (messages: WidgetMessageEnvelope[]) => {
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
  const [scrolledBottomGroup, setScrolledBottomGroup] = useState(false);
  const [scrolledTop, setScrolledTop] = useState(false);
  // const [ groupMessageTimestamps, setGroupMessageTimestamps] = useState<GroupMessageTimestampsProps>()
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [initMessagesLoaded, setInitMessagesLoaded] = useState<
    Record<string, boolean>
  >({});
  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [fetchingGroupMessages, setFetchingGroupMessages] = useState(false);

  const groupedMessages: (string | WidgetMessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    const msgs: (string | WidgetMessageEnvelope)[] = Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        (msgList as WidgetMessageEnvelope[]).some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .reduce((acc: (string | WidgetMessageEnvelope)[], [k, v]) => {
        acc.push(...(v as WidgetMessageEnvelope[]));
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

  const toTop = () => {
    setUnreadMessages(0);
    setScrolledTop(true);
    dispatch(updateScrollToTop(false));
  };

  const updateMediaUrl = useCallback(
    async (envelope: WidgetMessageEnvelope) => {
      const message = envelope?.message as unknown as MessagePayload;
      if (message?.media?.length) {
        const { media = [], type, data } = message || {};
        const channelId = [MessageType.FORWARD, MessageType.ISSUE].includes(
          type
        )
          ? data?.channel
          : envelope?.channel;
        const messageId = [MessageType.FORWARD, MessageType.ISSUE].includes(
          type
        )
          ? data?.messageId
          : message?._id;
        try {
          const filePromises = media.map(async (file) => {
            const { path, cUrl, cntType, name, provider } = file;
            if (provider === 'redington' || path || cUrl) return file;
            // const presignedUrl = await getPresignedUrl(
            //   channelId,
            //   messageId,
            //   { name, cntType, type: file?.type, _id: file?._id },
            //   'get'
            // );
            return { ...file, cUrl: '' };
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
    },
    []
  );

  const fetchHistory = async () => {
    if (paginationEnd) return;
    setFetchingMessages(true);
    try {
      const options = {
        channels: [channelId],
        count: 25,
        start: (messages?.[0]?.timetoken as string) || undefined,
        includeMessageActions: true,
      };

      const response = (await pubnub.fetchMessages(
        options
      )) as unknown as ProperFetchMessagesResponse;
      const newMessages = await Promise.all(
        (response?.channels[channelId] || []).map((m) => {
          // setMessageDelivered(m);
          return updateMediaUrl(m as WidgetMessageEnvelope);
        }) as unknown as WidgetMessageEnvelope[]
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

  const fetchGroupMessagesHistory = async () => {
    console.log('Fetching messages. Scroll flags:', {
      scrolledTop,
      scrolledBottomGroup,
    });

    if (!scrolledTop && !scrolledBottomGroup) {
      console.log('Skipping API call: No scroll action detected.');
      return;
    }

    setFetchingGroupMessages(true);

    try {
      const messages = getWaGroupMessagesResponse?.data?.messages;
      const params = {
        sessionId: sessionId || '',
        messageId: messageId || '',
        ...(scrolledTop
          ? { lte: Number(topMessageTimestamp) } // Fetch newer messages
          : { gte: Number(bottomMessageTimestamp) }), // Fetch older messages
        limit: 10,
        sellerWorkspaceId: workspaceId,
      };

      console.log('params', params);

      const response = await getWaGroupMessages(params).unwrap();

      if (response?.messages?.length) {
        dispatch(
          updateWaGroupMessagesInfo({
            ...response,
            isNewMessage: !scrolledTop,
          })
        );
      }

      // Reset scroll flags
      setScrolledTop(false);
      setScrolledBottomGroup(false);
    } catch (error) {
      console.error(error);
    } finally {
      setFetchingGroupMessages(false);
    }
  };

  useEffect(() => {
    getWaGroupMessagesResponse &&
      getWaGroupMessagesResponse?.isSuccess &&
      getWaGroupMessagesResponse?.data &&
      console.log(
        'Api called with new-timestamp and data :',
        { messageId, sessionId, bottomMessageTimestamp, topMessageTimestamp },
        `with new response result : ${JSON.stringify(
          getWaGroupMessagesResponse?.data
        )}`
      );
  }, [getWaGroupMessagesResponse]);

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

  useEffect(() => {
    getWaGroupMessagesResponse?.data &&
      dispatch(updateWaGroupMessagesInfo(getWaGroupMessagesResponse?.data));
  }, [getWaGroupMessagesResponse?.data]);

  useEffect(() => {
    dispatch(
      updateWaGroupMessagesLoading(getWaGroupMessagesResponse?.isLoading)
    );
  }, [getWaGroupMessagesResponse?.isLoading]);

  return {
    prevChannelId,
    scrolledBottom,
    scrolledTop,
    setScrolledTop,
    setScrolledBottom,
    scrolledBottomGroup,
    setScrolledBottomGroup,
    unreadMessages,
    setUnreadMessages,
    groupedMessages,
    initMessagesLoaded,
    fetchGroupMessagesHistory,
    getWaGroupMessagesResponse,
    getWaGroupMessages,
    fetchHistory,
    fetchingMessages,
    fetchingGroupMessages,
    hasNewMessages: (prevMessages?.length || 0) !== messages.length,
    goToBottom,
    toBottom,
    toTop,
    timestamp,
  };
};
