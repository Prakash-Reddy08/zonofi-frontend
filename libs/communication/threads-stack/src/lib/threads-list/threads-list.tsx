import { useVirtualizer } from '@tanstack/react-virtual';
import {
  ChannelCustomType,
  sortThreads,
  useGetThreads,
} from '@zonofi/chats-common';
import {
  ChannelDetails,
  ChannelTypeEnum,
  getAppliedThreadsFilter,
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

  const listRef = useRef<HTMLDivElement>(null);
  const appliedFilter = useAppSelector(getAppliedThreadsFilter);

  /** Filters for fetching threads */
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

  /** Estimate row height for virtualizer */
  const estimateSize = useCallback(
    () => (type === ChannelTypeEnum.ISSUETHREAD ? 78 : 72),
    [type]
  );

  const rowVirtualizer = useVirtualizer({
    count: thData.length,
    getScrollElement: () => listRef.current,
    estimateSize,
    measureElement: (element) => element.getBoundingClientRect().height,
    overscan: 5,
  });

  /** Fetch threads (one page at a time) */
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
      } catch (error) {
        console.error('getThreads error:', error);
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

  /** Scroll listener for infinite loading */
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (!hasMore || loading) return;

      const scrollBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      if (scrollBottom < 150) {
        getThreads();
      }
    };

    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [getThreads, hasMore, loading]);

  /** Reset data when type, filters, or archive flag changes */
  useEffect(() => {
    setThData([]);
    setNextPageToken(undefined);
    setHasMore(true);
    getThreads(true);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [threadFilters, isArchived, type]);

  /** Reset scroll position when switching tab */
  const scrollToTop = useCallback(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
      rowVirtualizer.scrollToIndex(0, { align: 'start' });
    }
  }, [rowVirtualizer]);

  useEffect(() => {
    scrollToTop();
  }, [type]);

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
  const renderEmptyView = () => {
    switch (type) {
      case ChannelTypeEnum.CUSTOMERTHREAD:
        return (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoCustomerThreads}
            text="No customer threads yet. Customer conversations related to orders, invoices, and payments will appear here"
            textContainerStyles={{ width: '214px' }}
          />
        );
      case ChannelTypeEnum.ISSUETHREAD:
        return (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoIssueThreads}
            text="No issues raised yet. Any customer complaints or transaction-related queries will appear here once logged"
            textContainerStyles={{ width: '214px' }}
          />
        );
      case ChannelTypeEnum.GROUPTHREAD:
        return (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoGroupThreads}
            text="No group threads yet. Group threads will appear here when messages are sent to or received from multiple customers together"
            textContainerStyles={{ width: '214px' }}
          />
        );
      default:
        return null;
    }
  };

  /** Render threads */
  if (isEmpty(thData) || isUndefined(thData)) {
    return renderEmptyView();
  }

  return (
    <div ref={listRef} className="threads-side-panel-list">
      <div
        className="threads-list-container"
        style={{
          height: `${rowVirtualizer.getTotalSize() + 44}px`,
          position: 'relative',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualItem) => {
          const thread = thData[virtualItem.index];
          if (!thread) return null;

          return (
            <ThreadsTab
              key={thread.id}
              tab={thread}
              size={virtualItem.size}
              start={virtualItem.start}
              dataChannelId={thread.id}
              data-index={virtualItem.index}
            />
          );
        })}

        {/* Loader indicator */}
        {loading && (
          <div
            className="threads-side-panel-list-loading-indicator comms-font-size-small"
            style={{
              top: `${rowVirtualizer.getTotalSize()}px`,
            }}
          >
            Loading more threads...
          </div>
        )}
      </div>
    </div>
  );
};
