import { Virtuoso } from 'react-virtuoso';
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
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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

  const appliedFilter = useAppSelector(getAppliedThreadsFilter);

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
    <Virtuoso
      style={{ height: '100%' }}
      data={thData}
      overscan={200}
      increaseViewportBy={200}
      // ✅ Scroll anchoring during top insertions
      followOutput="auto"
      // ✅ Infinite loading trigger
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
  );
};
