import { MessageEnvelope, MessageType } from '@zonofi/common';
import {
  useAppSelector,
  dispatch,
  getChannelMessages,
  updateMessagesByChannelId,
  getCurrentChannelPagination,
  updateChannelPagination,
  getIsScrollToBottom,
  updateScrollToBottom,
  getWorkspaceId,
  useLazyGetInternalNotesQuery,
  updateInternalNotesPagination,
  getCurrentChannelInternalNotePaginationKey,
  InternalNoteLastKey,
  InternalNoteData,
} from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePrevious } from '../hooks/previous';
import { groupMessagesByDay } from '../functions/group-messages-by-day';
import { isEmpty } from 'lodash';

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
  includeInternalNotes?: boolean;
}

export const useMessageListCore = ({
  channelId,
  customerId,
  isZoey = false,
  includeInternalNotes = false,
}: MessageListCoreProps) => {
  const pubnub = usePubNub();
  const [getInternalNotes] = useLazyGetInternalNotesQuery();

  const messages = useAppSelector(getChannelMessages(channelId)) || [];
  const workspaceId = useAppSelector(getWorkspaceId);
  const paginationEnd = useAppSelector(getCurrentChannelPagination(channelId));
  const internalNotePaginationKey = useAppSelector(
    getCurrentChannelInternalNotePaginationKey(channelId)
  );
  const goToBottom = useAppSelector(getIsScrollToBottom);

  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [internalNotesEnd, setInternalNotesEnd] = useState(false);
  const prevChannelId = usePrevious(channelId);
  const prevMessages = usePrevious(messages);

  /** Redux dispatchers */
  const setMessages = useCallback(
    (msgs: MessageEnvelope[]) =>
      dispatch(updateMessagesByChannelId({ channelId, messages: msgs })),
    [channelId]
  );

  const setPaginationEnd = useCallback(
    (value: boolean) =>
      dispatch(updateChannelPagination({ channelId, pagination: value })),
    [channelId]
  );

  const setInternalNotePagination = useCallback(
    (key: InternalNoteLastKey) =>
      dispatch(updateInternalNotesPagination({ channelId, pagination: key })),
    [channelId]
  );

  /** Merge & sort */
  const mergeMessages = useCallback(
    (msgs: MessageEnvelope[], notes: any[] = []) => {
      const all = [...msgs];
      notes.forEach((note) => {
        all.push({
          channel: channelId,
          timetoken: note.timetoken,
          message: {
            ...note.message,
            type: MessageType.TEXT,
            _id: `internal-note-${note.timetoken}`,
          },
          isInternalNote: true,
          actions: {},
        });
      });
      return all.sort((a, b) => Number(a.timetoken) - Number(b.timetoken));
    },
    [channelId]
  );

  /** Fetch older PubNub messages */
  const fetchHistory = useCallback(async (): Promise<MessageEnvelope[]> => {
    const response = (await pubnub.fetchMessages({
      channels: [channelId],
      count: 25,
      start: (messages[0]?.timetoken as string) || undefined,
      includeMessageActions: true,
    })) as unknown as ProperFetchMessagesResponse;

    const newMsgs = (response?.channels?.[channelId] ||
      []) as MessageEnvelope[];

    const filteredMsgs = isZoey
      ? newMsgs.filter((m) => m.message?.isZoey)
      : newMsgs;

    if (newMsgs.length < 25) setPaginationEnd(true);

    return filteredMsgs;
  }, [pubnub, channelId, messages, setPaginationEnd]);

  /** Fetch older internal notes */
  const fetchInternalNotes = useCallback(async (): Promise<
    InternalNoteData[]
  > => {
    if (!includeInternalNotes || !customerId || internalNotesEnd) return [];

    try {
      const res = await getInternalNotes({
        workspaceId,
        customerId,
        ...(internalNotePaginationKey ?? {}),
      }).unwrap();

      const newNotes = res?.data?.messages ?? [];
      if (newNotes.length === 0) {
        setInternalNotesEnd(true);
        return [];
      }

      if (res?.data?.lastKey) {
        setInternalNotePagination(res.data.lastKey);
      } else {
        setInternalNotesEnd(true);
      }

      return newNotes;
    } catch (err) {
      console.error('fetchInternalNotes error:', err);
      return [];
    }
  }, [
    includeInternalNotes,
    customerId,
    internalNotesEnd,
    workspaceId,
    internalNotePaginationKey,
    getInternalNotes,
    setInternalNotePagination,
  ]);

  /** Combined fetch: merges PubNub + Notes */
  const fetchCombinedHistory = useCallback(async () => {
    if (fetchingMessages || paginationEnd) return;
    setFetchingMessages(true);

    try {
      const [newMsgs, newNotes] = await Promise.all([
        fetchHistory(),
        fetchInternalNotes(),
      ]);

      const combined = mergeMessages([...newMsgs, ...messages], newNotes);
      setMessages(combined);
    } catch (err) {
      console.error('fetchCombinedHistory error:', err);
    } finally {
      setFetchingMessages(false);
    }
  }, [
    fetchHistory,
    fetchInternalNotes,
    mergeMessages,
    messages,
    paginationEnd,
    fetchingMessages,
    setMessages,
  ]);

  /** Reset state on channel change */
  useEffect(() => {
    if (!pubnub || !channelId || prevChannelId === channelId) return;
    setPaginationEnd(false);
    setInternalNotesEnd(false);
    setMessages([]);
  }, [channelId, pubnub, prevChannelId, setMessages, setPaginationEnd]);

  /** Group messages for display */
  const groupedMessages = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    return Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        (msgList as MessageEnvelope[]).some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .flatMap(([k, v]) => [...(v as MessageEnvelope[]), k]);
  }, [messages]);

  /** Unread messages counter */
  const unreadMessages =
    messages.length - (prevMessages?.length ?? 0) > 0 ? 1 : 0;

  const toBottom = useCallback(() => {
    dispatch(updateScrollToBottom(false));
  }, []);

  return {
    groupedMessages,
    fetchCombinedHistory,
    fetchingMessages,
    unreadMessages,
    goToBottom,
    toBottom,
  };
};
