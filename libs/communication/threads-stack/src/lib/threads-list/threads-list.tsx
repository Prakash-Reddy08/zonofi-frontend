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

  /** Virtualizer setup */
  const rowVirtualizer = useVirtualizer({
    count: thData.length,
    getScrollElement: () => listRef.current,
    estimateSize: useCallback(() => 76, []),
    measureElement: useCallback(
      (el: HTMLElement) => el?.getBoundingClientRect().height ?? 0,
      []
    ),
    overscan: 5,
  });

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

  /** Infinite scroll listener */
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (!hasMore || loading) return;
      const scrollBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      if (scrollBottom < 150) getThreads();
    };

    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [getThreads, hasMore, loading]);

  /** Reset when filters/type/archive change */
  useEffect(() => {
    setThData([]);
    setNextPageToken(undefined);
    setHasMore(true);
    getThreads(true);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [threadFilters, isArchived, type]);

  /** Scroll to top when switching tab */
  const scrollToTop = useCallback(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
      rowVirtualizer.scrollToIndex(0, { align: 'start' });
    }
  }, [rowVirtualizer]);

  useEffect(() => {
    scrollToTop();
  }, [type]);

  /** Handle reorder / prepend */
  const prevIdsRef = useRef<string[]>([]);
  const prevTotalSizeRef = useRef(0);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const currentIds = thData.map((x) => x.id);
    const prevIds = prevIdsRef.current;
    const newTotal = rowVirtualizer.getTotalSize();
    const prevTotal = prevTotalSizeRef.current;
    const delta = newTotal - prevTotal;

    // Detect reorder (existing elements moved)
    const isReordered =
      prevIds.length === currentIds.length &&
      prevIds.some((id, i) => id !== currentIds[i]);

    if (isReordered) {
      // Re-measure all to avoid overlap
      rowVirtualizer.measure();
    } else if (delta > 0 && listEl.scrollTop > 0) {
      // Preserve scroll position on prepend
      listEl.scrollTop += delta;
    }

    prevIdsRef.current = currentIds;
    prevTotalSizeRef.current = newTotal;
  }, [thData, rowVirtualizer]);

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
  };

  /** Render threads */

  if (isEmpty(thData) || isUndefined(thData)) return renderEmptyView();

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
              virtualItem={virtualItem}
              measureElement={rowVirtualizer.measureElement}
            />
          );
        })}

        {loading && (
          <div
            className="threads-side-panel-list-loading-indicator comms-font-size-small"
            style={{ top: `${rowVirtualizer.getTotalSize()}px` }}
          >
            Loading more threads...
          </div>
        )}
      </div>
    </div>
  );
};
