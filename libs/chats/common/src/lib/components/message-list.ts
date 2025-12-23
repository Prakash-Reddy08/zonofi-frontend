import {
  ImageFileExtensions,
  MessageEnvelope,
  MessagePayload,
  MessageType,
} from '@zonofi/common';
import {
  getChannelMessages,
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
  useLazyGetInternalNotesQuery,
  InternalNoteData,
  getCurrentChannelInternalNotePaginationKey,
  updateInternalNotesPagination,
  InternalNoteLastKey,
  InternalNotesApiResponse,
} from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useGetPresignedUrl } from '../hooks';
import { isEmpty } from 'lodash';
import { usePrevious } from '../hooks/previous';
import { groupMessagesByDay } from '../functions/group-messages-by-day';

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
  customerId?: string;
  isZoey?: boolean;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
  includeInternalNotes?: boolean;
}

const convertInternalNoteToMessage = (
  channel: string,
  internalNote: InternalNoteData
): MessageEnvelope => {
  const message: MessagePayload = {
    ...internalNote.message,
    type: MessageType.TEXT,
    _id: `internal-note-${internalNote.timetoken}`,
    sId: '',
    user: {},
  };
  return {
    channel,
    message,
    isInternalNote: true,
    timetoken: internalNote.timetoken,
    actions: {},
    displayTimetoken: internalNote.timetoken,
  };
};

const mergeAndSortMessages = (
  channel: string,
  messages: MessageEnvelope[],
  internalNotes: InternalNoteData[]
): MessageEnvelope[] => {
  const messageMap = new Map<string | number, MessageEnvelope>();

  messages.forEach((msg) => messageMap.set(msg.timetoken, msg));

  internalNotes
    .filter((note) => note.isInternalNote)
    .forEach((note) => {
      const converted = convertInternalNoteToMessage(channel, note);
      messageMap.set(converted.timetoken, converted);
    });

  return Array.from(messageMap.values()).sort(
    (a, b) => (a.timetoken as number) - (b.timetoken as number)
  );
};

export const useMessageListCore = ({
  channelId,
  customerId,
  isZoey = false,
  includeInternalNotes = false,
}: MessageListCoreProps) => {
  const pubnub = usePubNub();

  const [getWaGroupMessages, getWaGroupMessagesResponse] =
    useLazyGetWaGroupMessagesQuery();
  const [getInternalNotes] = useLazyGetInternalNotesQuery();

  // Selectors
  const goToBottom = useAppSelector(getIsScrollToBottom);
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];
  const workspaceId = useAppSelector(getWorkspaceId);
  const { sessionId, messageId, timestamp } = useAppSelector(getWaGroupDetails);
  const { topMessageTimestamp, bottomMessageTimestamp } = useAppSelector(
    getWaGroupMessageBoundries
  );
  const paginationEnd = useAppSelector(getCurrentChannelPagination(channelId));
  const internalNotePaginationKey = useAppSelector(
    getCurrentChannelInternalNotePaginationKey(channelId)
  );

  // Previous values
  const prevChannelId = usePrevious(channelId);
  const prevMessages = usePrevious(messages);

  // Local state
  const [scrolledBottom, setScrolledBottom] = useState(true);
  const [scrolledBottomGroup, setScrolledBottomGroup] = useState(false);
  const [scrolledTop, setScrolledTop] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [initMessagesLoaded, setInitMessagesLoaded] = useState<
    Record<string, boolean>
  >({});
  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [fetchingGroupMessages, setFetchingGroupMessages] = useState(false);
  const [internalNotesPaginationEnd, setInternalNotesPaginationEnd] =
    useState(false);

  // Track whether we need to continue fetching internal notes
  const [shouldFetchMoreNotes, setShouldFetchMoreNotes] = useState(false);

  const { getPresignedUrl } = useGetPresignedUrl();

  // Memoized dispatchers
  const setMessages = useCallback(
    (messages: MessageEnvelope[]) => {
      const normalized = messages
        .map((msg) => {
          const displayTimetoken = msg.message?.eventTimestamp
            ? String(msg.message.eventTimestamp)
            : (msg.displayTimetoken ?? msg.timetoken);
          return { ...msg, displayTimetoken };
        })
        .sort(
          (a, b) => Number(a.displayTimetoken) - Number(b.displayTimetoken)
        );

      dispatch(
        updateMessagesByChannelId({
          channelId,
          messages: normalized,
        })
      );
    },
    [channelId]
  );

  const setPaginationEnd = useCallback(
    (value: boolean) => {
      dispatch(updateChannelPagination({ channelId, pagination: value }));
    },
    [channelId]
  );

  const setInternalNotePaginationKey = useCallback(
    (value: InternalNoteLastKey) => {
      dispatch(updateInternalNotesPagination({ channelId, pagination: value }));
    },
    [channelId]
  );

  const lowerBoundTimetoken = useMemo(() => {
    return messages.length ? Number(messages[0].timetoken) : 0;
  }, [messages]);

  const visibleMessages = useMemo(() => {
    if (!messages.length) return [];

    return messages.filter(
      (m) => paginationEnd || Number(m.displayTimetoken) >= lowerBoundTimetoken
    );
  }, [messages, lowerBoundTimetoken]);

  // Grouped messages memo
  const groupedMessages: (string | MessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(visibleMessages);
    return Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        (msgList as MessageEnvelope[]).some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .flatMap(([k, v]) => [...(v as MessageEnvelope[]), k]);
  }, [visibleMessages]);

  // Scroll handlers
  const toBottom = useCallback(() => {
    setUnreadMessages(0);
    setScrolledBottom(true);
    dispatch(updateScrollToBottom(false));
  }, []);

  const toTop = useCallback(() => {
    setUnreadMessages(0);
    setScrolledTop(true);
    dispatch(updateScrollToTop(false));
  }, []);

  // Fetch internal notes with pagination awareness
  const fetchInternalNotes = useCallback(async (): Promise<
    InternalNotesApiResponse | undefined
  > => {
    if (!includeInternalNotes || !customerId || internalNotesPaginationEnd) {
      return undefined;
    }

    try {
      const response = await getInternalNotes({
        workspaceId,
        customerId,
        ...(internalNotePaginationKey ?? {}),
      }).unwrap();

      // Check if we've reached the end of internal notes pagination
      const notesReceived = response?.data?.messages?.length || 0;
      if (notesReceived === 0 || !response?.data?.lastKey) {
        setInternalNotesPaginationEnd(true);
      }

      return response;
    } catch (error) {
      console.error('Failed to fetch internal notes:', error);
      return undefined;
    }
  }, [
    includeInternalNotes,
    customerId,
    workspaceId,
    internalNotePaginationKey,
    internalNotesPaginationEnd,
    getInternalNotes,
  ]);

  // Update media URLs
  const updateMediaUrl = useCallback(
    async (envelope: MessageEnvelope): Promise<MessageEnvelope> => {
      const message = envelope?.message as unknown as MessagePayload;

      if (!message?.media?.length) {
        return envelope;
      }

      const { media = [], type, data } = message;
      const targetChannelId = [MessageType.FORWARD, MessageType.ISSUE].includes(
        type
      )
        ? data?.channel
        : envelope?.channel;
      const targetMessageId = [MessageType.FORWARD, MessageType.ISSUE].includes(
        type
      )
        ? data?.messageId
        : message?._id;

      try {
        const updatedMedia = await Promise.all(
          media.map(async (file) => {
            const { path, cUrl, cntType, name, provider } = file;
            const isImage =
              ImageFileExtensions.includes(cntType) ||
              cntType.includes('image');

            if (provider === 'redington' || path || cUrl || !isImage) {
              return file;
            }

            const presignedUrl = await getPresignedUrl({
              name: name ?? '',
              cntType,
              messageId: targetMessageId,
              method: 'get',
              channelId: targetChannelId,
            });

            return { ...file, cUrl: presignedUrl };
          })
        );

        return { ...envelope, message: { ...message, media: updatedMedia } };
      } catch (error) {
        console.error('Failed to update media URLs:', error);
        return envelope;
      }
    },
    [getPresignedUrl]
  );

  // Fetch message history with intelligent note merging
  const fetchHistory = useCallback(async () => {
    if (fetchingMessages) return;

    // Determine what needs to be fetched
    const shouldFetchMessages = !paginationEnd;
    const shouldFetchNotes =
      includeInternalNotes && customerId && !internalNotesPaginationEnd;

    if (!shouldFetchMessages && !shouldFetchNotes) return;

    setFetchingMessages(true);
    try {
      let newMessages: MessageEnvelope[] = [];
      let allMessages = [...messages];

      // Fetch regular messages if pagination not ended
      if (shouldFetchMessages) {
        const options = {
          channels: [channelId],
          count: 25,
          start: (messages?.[0]?.timetoken as string) || undefined,
          includeMessageActions: true,
        };

        const response = (await pubnub.fetchMessages(
          options
        )) as unknown as ProperFetchMessagesResponse;

        newMessages = await Promise.all(
          (response?.channels[channelId] || []).map(
            (m) =>
              // updateMediaUrl(m as MessageEnvelope)
              m
          ) as unknown as MessageEnvelope[]
        );

        const filteredMessages = isZoey
          ? newMessages.filter((m) => m.message?.isZoey)
          : newMessages;

        allMessages = [...messages, ...filteredMessages];

        // Update message pagination state
        setPaginationEnd(!response.more && newMessages.length < 25);
      }

      // Fetch internal notes if needed
      if (shouldFetchNotes) {
        const notesResponse = await fetchInternalNotes();

        if (notesResponse?.data) {
          const notes = notesResponse.data.messages || [];

          // Merge and sort all messages with notes
          allMessages = mergeAndSortMessages(channelId, allMessages, notes);

          // Update internal notes pagination key
          if (notesResponse.data.lastKey) {
            setInternalNotePaginationKey(notesResponse.data.lastKey);
          }

          // Check if fetched notes fall within the current message range
          // If notes exist beyond current messages, we might need to fetch more
          if (notes.length > 0 && !paginationEnd) {
            const oldestMessageTimetoken = messages[0]?.timetoken as number;
            const oldestNoteTimetoken = Math.min(
              ...notes.map((n) => Number(n.timetoken))
            );

            // If notes are older than our oldest message, we should continue fetching
            if (
              oldestNoteTimetoken < oldestMessageTimetoken &&
              newMessages.length === 25
            ) {
              setShouldFetchMoreNotes(true);
            }
          }
        }
      }

      setMessages(allMessages);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setFetchingMessages(false);
    }
  }, [
    paginationEnd,
    internalNotesPaginationEnd,
    fetchingMessages,
    channelId,
    messages,
    pubnub,
    updateMediaUrl,
    isZoey,
    includeInternalNotes,
    customerId,
    fetchInternalNotes,
    setPaginationEnd,
    setMessages,
    setInternalNotePaginationKey,
  ]);

  // Auto-fetch more notes if they exist in the timeline
  useEffect(() => {
    if (shouldFetchMoreNotes && !fetchingMessages && includeInternalNotes) {
      setShouldFetchMoreNotes(false);
      // Trigger another fetch to get more messages/notes
      fetchHistory();
    }
  }, [
    shouldFetchMoreNotes,
    fetchingMessages,
    includeInternalNotes,
    fetchHistory,
  ]);

  // Fetch group messages history
  const fetchGroupMessagesHistory = useCallback(async () => {
    if (!scrolledTop && !scrolledBottomGroup) {
      console.log('Skipping API call: No scroll action detected.');
      return;
    }

    setFetchingGroupMessages(true);
    try {
      const params = {
        sessionId: sessionId || '',
        messageId: messageId || '',
        ...(scrolledTop
          ? { lte: Number(topMessageTimestamp) }
          : { gte: Number(bottomMessageTimestamp) }),
        limit: 10,
        sellerWorkspaceId: workspaceId,
      };

      const response = await getWaGroupMessages(params).unwrap();

      if (response?.messages?.length) {
        dispatch(
          updateWaGroupMessagesInfo({
            ...response,
            isNewMessage: !scrolledTop,
          })
        );
      }

      setScrolledTop(false);
      setScrolledBottomGroup(false);
    } catch (error) {
      console.error('Failed to fetch group messages:', error);
    } finally {
      setFetchingGroupMessages(false);
    }
  }, [
    scrolledTop,
    scrolledBottomGroup,
    sessionId,
    messageId,
    topMessageTimestamp,
    bottomMessageTimestamp,
    workspaceId,
    getWaGroupMessages,
  ]);

  // Initialize messages on channel change
  useEffect(() => {
    if (!pubnub || !channelId || channelId === prevChannelId) return;

    // Reset internal notes pagination state on channel change
    setInternalNotesPaginationEnd(false);
    setShouldFetchMoreNotes(false);

    if (!initMessagesLoaded[channelId]) {
      fetchHistory()
        .then(() => {
          setInitMessagesLoaded((curr) => ({ ...curr, [channelId]: true }));
        })
        .catch((e) => console.error('Failed to initialize messages:', e));
    }
  }, [channelId, prevChannelId, pubnub, initMessagesLoaded, fetchHistory]);

  // Track unread messages
  useEffect(() => {
    if (
      !messages?.length ||
      scrolledBottom ||
      messages.length - (prevMessages?.length || 0) !== 1
    ) {
      return;
    }

    const latestMessage = messages[messages.length - 1];
    const prevLatestMessage = prevMessages?.[prevMessages.length - 1];

    if (
      latestMessage &&
      prevLatestMessage &&
      Number(latestMessage.timetoken) > Number(prevLatestMessage.timetoken)
    ) {
      setUnreadMessages((unread) => unread + 1);
    }
  }, [messages, prevMessages, scrolledBottom]);

  // Update group messages info
  useEffect(() => {
    if (getWaGroupMessagesResponse?.data) {
      dispatch(updateWaGroupMessagesInfo(getWaGroupMessagesResponse.data));
    }
  }, [getWaGroupMessagesResponse?.data]);

  // Update group messages loading state
  useEffect(() => {
    dispatch(
      updateWaGroupMessagesLoading(
        getWaGroupMessagesResponse?.isLoading ?? false
      )
    );
  }, [getWaGroupMessagesResponse?.isLoading]);

  // Check if both paginations have ended
  const allPaginationEnded =
    paginationEnd && (!includeInternalNotes || internalNotesPaginationEnd);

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
    fetchInternalNotes,
    internalNotePaginationKey,
    internalNotesPaginationEnd,
    allPaginationEnded,
  };
};
