import { Virtuoso, VirtuosoHandle } from 'react-virtuoso';
import {
  ChannelCustomType,
  sortThreads,
  useGetThreads,
} from '@zonofi/chats-common';
import {
  ChannelDetails,
  ChannelTypeEnum,
  getAppliedThreadsFilter,
  getCurrentChannelId,
  ThreadTypeEnum,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { EmptyViewNew, SHARED_PNGS } from '@zonofi/shared';
import { isEmpty, isUndefined } from 'lodash';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ThreadsTab } from './threads-tab';

interface ThreadsListProps {
  type: ThreadTypeEnum;
  isArchived?: boolean;
}

const ThreadTabTypeMap: Record<ThreadTypeEnum, ChannelCustomType> = {
  [ChannelTypeEnum.CUSTOMERTHREAD]: ChannelCustomType.CustomerThread,
  [ChannelTypeEnum.ISSUETHREAD]: ChannelCustomType.IssueThread,
  [ChannelTypeEnum.GROUPTHREAD]: ChannelCustomType.GroupThread,
};

export const ThreadsList: React.FC<ThreadsListProps> = ({
  type,
  isArchived = false,
}) => {
  const [thData, setThData] = useState<ChannelDetails[]>([]);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>();
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [visibleRange, setVisibleRange] = useState<{
    startIndex: number;
    endIndex: number;
  } | null>(null);

  const virtuosoRef = useRef<VirtuosoHandle>(null);
  const lastAutoScrollIdRef = useRef<string | null>(null);
  const appliedFilter = useAppSelector(getAppliedThreadsFilter);
  const currentChannelId = useAppSelector(getCurrentChannelId);

  const threadFilters = useMemo(
    () => ({
      teamMemberIds: appliedFilter?.teamMember,
      divisionIds: appliedFilter?.divisionList,
      cfaIds: appliedFilter?.cfaList,
      status: {
        ...appliedFilter?.transactionStatus,
        transactionType: appliedFilter?.issueThreadTransaction,
      },
      routes: appliedFilter?.routes,
      customerSegment: appliedFilter?.customerSegment,
      dynamicSegment: appliedFilter?.dynamicSegment,
      customerLifeCycle: appliedFilter?.customerLifeCycle,
      customers: appliedFilter?.customer,
    }),
    [appliedFilter]
  );

  const { fetchThreads, threadsSelectorMap } = useGetThreads();

  const threadSelector =
    type === ChannelTypeEnum.ISSUETHREAD && isArchived
      ? threadsSelectorMap['closedissues']
      : threadsSelectorMap[
          ThreadTabTypeMap[type] as keyof typeof threadsSelectorMap
        ];

  const threadsData = useAppSelector(threadSelector);
  const pinnedThread = useMemo(() => {
    if (!currentChannelId) return null;

    const inListIndex = thData.findIndex(
      (thread) => thread.id === currentChannelId
    );
    const inList = inListIndex !== -1;

    if (inList && visibleRange) {
      const isVisible =
        inListIndex >= visibleRange.startIndex &&
        inListIndex <= visibleRange.endIndex;
      if (isVisible) return null;
      if (inListIndex < visibleRange.startIndex) return null;
    } else if (inList && !visibleRange) {
      return null;
    }

    return (
      thData.find((thread) => thread.id === currentChannelId) ||
      threadsData.find((thread) => thread.id === currentChannelId) ||
      null
    );
  }, [currentChannelId, thData, threadsData, visibleRange]);

  /** Auto-scroll only if current thread is above visible range */
  useEffect(() => {
    if (!currentChannelId || !visibleRange || thData.length === 0) return;
    if (pinnedThread) return;
    if (lastAutoScrollIdRef.current === currentChannelId) return;

    const index = thData.findIndex((thread) => thread.id === currentChannelId);
    if (index === -1) return;

    if (index < visibleRange.startIndex) {
      lastAutoScrollIdRef.current = currentChannelId;
      virtuosoRef.current?.scrollToIndex({
        index,
        align: 'start',
        behavior: 'smooth',
      });
    }
  }, [currentChannelId, thData, visibleRange, pinnedThread]);

  /** Fetch threads (paged) */
  const getThreads = useCallback(
    async (reset = false) => {
      if (loading || (!hasMore && !reset)) return;

      setLoading(true);
      try {
        const response = await fetchThreads({
          type: ThreadTabTypeMap[type],
          filters: threadFilters,
          isClosedIssues: isArchived,
          refresh: reset,
          nextPageToken: reset ? undefined : nextPageToken,
        });

        setThData((prev) =>
          reset
            ? response.data
            : [
                ...prev,
                ...response.data.filter(
                  (x) => !prev.some((p) => p.id === x.id)
                ),
              ]
        );

        setNextPageToken(response.nextPageToken);
        setHasMore(response.hasMore);
      } catch (e) {
        console.error('getThreads error:', e);
      } finally {
        setLoading(false);
      }
    },
    [
      fetchThreads,
      type,
      threadFilters,
      isArchived,
      loading,
      hasMore,
      nextPageToken,
    ]
  );

  /** Reset when filters/type/archive change */
  useEffect(() => {
    setThData([]);
    setNextPageToken(undefined);
    setHasMore(true);
    getThreads(true);
  }, [threadFilters, isArchived, type]);

  /** Fallback when no filters applied */
  useEffect(() => {
    const { status, ...restFilters } = threadFilters;

    const isApplied =
      Object.values(status).some((x) => (x?.length || 0) > 0) ||
      Object.values(restFilters).some((x) => (x?.length || 0) > 0);

    if (!isApplied) {
      setThData(sortThreads(threadsData));
    }
  }, [threadFilters, threadsData]);

  /** Empty state renderer */
  if (isEmpty(thData) || isUndefined(thData)) {
    const emptyViewMap = {
      [ChannelTypeEnum.CUSTOMERTHREAD]: {
        img: SHARED_PNGS.NoCustomerThreads,
        text: 'No customer threads yet. Customer conversations related to orders, invoices, and payments will appear here',
      },
      [ChannelTypeEnum.ISSUETHREAD]: {
        img: SHARED_PNGS.NoIssueThreads,
        text: 'No issues raised yet. Any customer complaints or transaction-related queries will appear here once logged',
      },
      [ChannelTypeEnum.GROUPTHREAD]: {
        img: SHARED_PNGS.NoGroupThreads,
        text: 'No group threads yet. Group threads will appear here when messages are sent to or received from multiple customers together',
      },
    };

    const view = emptyViewMap[type];

    return (
      <EmptyViewNew
        imageUrl={view.img}
        text={view.text}
        textContainerStyles={{ width: '214px' }}
      />
    );
  }

  /** Render threads using Virtuoso */
  return (
    <div className="threads-list-virtuoso-container">
      <Virtuoso
        ref={virtuosoRef}
        style={{ flex: 1 }}
        data={thData}
        overscan={200}
        increaseViewportBy={200}
        rangeChanged={(range) => setVisibleRange(range)}
        endReached={() => {
          if (hasMore && !loading) {
            getThreads();
          }
        }}
        itemContent={(_idx, thread) => (
          <ThreadsTab key={thread.id} tab={thread} />
        )}
        components={{
          Footer: () =>
            loading ? (
              <div className="threads-side-panel-list-loading-indicator comms-font-size-small">
                Loading more threads...
              </div>
            ) : null,
        }}
      />
      {pinnedThread && <ThreadsTab key={pinnedThread.id} tab={pinnedThread} />}
    </div>
  );
};
