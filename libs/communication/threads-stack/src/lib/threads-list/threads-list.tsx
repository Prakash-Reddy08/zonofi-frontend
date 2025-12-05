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
  getGreaterThanChannelsFetchedForNotFoundChannel,
  getLessThanChannelsFetchedForNotFoundChannel,
  getNotFoundChannelId,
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
  const [isCloseToBottom, setIsCloseToBottom] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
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

  const estimateSize = useCallback(
    () => (type === ChannelTypeEnum.ISSUETHREAD ? 78 : 72),
    [type]
  );

  const rowVirtualizer = useVirtualizer({
    count: thData.length,
    getScrollElement: () => listRef.current,
    estimateSize: estimateSize,
    measureElement: (element) => element.getBoundingClientRect().height,
    overscan: 5,
  });

  const renderEmptyView = () => {
    switch (type) {
      case ChannelTypeEnum.CUSTOMERTHREAD:
        return (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoCustomerThreads}
            text="No customer threads yet. Customer conversations related to orders, invoices, and payments will appear here"
            textContainerStyles={{
              width: '214px',
            }}
          />
        );
      case ChannelTypeEnum.ISSUETHREAD:
        return (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoIssueThreads}
            text="No issues raised yet. Any customer complaints or transaction-related queries will appear here once logged"
            textContainerStyles={{
              width: '214px',
            }}
          />
        );
      case ChannelTypeEnum.GROUPTHREAD:
        return (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoGroupThreads}
            text="No group threads yet. Group threads will appear here when messages are sent to or received from multiple customers together"
            textContainerStyles={{
              width: '214px',
            }}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    const lastItem = rowVirtualizer.getVirtualItems().at(-1);
    const isCloseToBottom = lastItem
      ? lastItem.index >= thData.length - 5
      : true;
    setIsCloseToBottom(isCloseToBottom);
  }, [rowVirtualizer.getVirtualItems(), thData.length]);

  const getThreads = () => {
    fetchThreads({
      type: ThreadTabTypeMap[type] as ChannelCustomType,
      filters: threadFilters,
      isClosedIssues: isArchived,
    })
      .then((data) => {
        setThData(data);
        setIsCloseToBottom(false);
      })
      .catch((error) => console.log('fetchThreads error:', error));
  };

  useEffect(() => {
    if (isCloseToBottom) {
      getThreads();
    }
  }, [isCloseToBottom]);

  useEffect(() => {
    getThreads();
  }, [threadFilters, isArchived, type]);

  const scrollToTop = useCallback(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = 0;
    rowVirtualizer.scrollToIndex(0, { align: 'start' });
  }, [rowVirtualizer]);

  useEffect(() => {
    scrollToTop();
  }, [scrollToTop, type]);

  useEffect(() => {
    const { status, ...restFilters } = threadFilters;
    const isApplied =
      Object.values(status).some((x) => (x?.length || 0) > 0) ||
      Object.values(restFilters).some((x) => (x?.length || 0) > 0);

    if (!isApplied) {
      setThData(sortThreads(threadsData));
    }
  }, [threadFilters, threadsData]);

  // useEffect(() => {
  //   const foundCurrentChannel = customerThreads?.find(
  //     (thread) => thread.id === currentChannel?.id
  //   );
  //   if (foundCurrentChannel) {
  //     setStopLoadingChannelsOnDefaultScrollToBottom(true);
  //   }
  // }, [customerThreads, currentChannel]);

  // const greaterThanChannelsFetchedForNotFoundChannel = useAppSelector(
  //   getGreaterThanChannelsFetchedForNotFoundChannel
  // );
  // const lessThanChannelsFetchedForNotFoundChannel = useAppSelector(
  //   getLessThanChannelsFetchedForNotFoundChannel
  // );
  // const notFoundChannelId = useAppSelector(getNotFoundChannelId);

  // const findChannelByScrolling = useCallback(
  //   async (channelId: string, attempts = 0) => {
  //     if (attempts > 20) return; // Safety limit to prevent infinite loops

  //     const element = document.querySelector(
  //       `[data-channel-id="${channelId}"]`
  //     );
  //     if (element) {
  //       element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  //       dispatch(updateNotFoundChannelId(''));
  //       return;
  //     }

  //     // If element not found, scroll down more and try again
  //     const virtualItems = rowVirtualizer.getVirtualItems();
  //     const lastItem = virtualItems[virtualItems.length - 1];

  //     if (lastItem && hasNextPage) {
  //       rowVirtualizer.scrollToIndex(lastItem.index + 10);
  //       await new Promise((resolve) => setTimeout(resolve, 500)); // Wait for new items to load
  //       findChannelByScrolling(channelId, attempts + 1);
  //     }
  //   },
  //   [rowVirtualizer, hasNextPage]
  // );

  // React.useEffect(() => {
  //   if (
  //     greaterThanChannelsFetchedForNotFoundChannel &&
  //     lessThanChannelsFetchedForNotFoundChannel &&
  //     notFoundChannelId
  //   ) {
  //     findChannelByScrolling(notFoundChannelId);
  //   }
  // }, [
  //   greaterThanChannelsFetchedForNotFoundChannel,
  //   lessThanChannelsFetchedForNotFoundChannel,
  //   notFoundChannelId,
  //   findChannelByScrolling,
  // ]);

  // console.log('data i want to check', data);
  console.log('test: thData: ', thData);

  return isEmpty(thData) || isUndefined(thData) ? (
    renderEmptyView()
  ) : (
    <div ref={listRef} className="threads-side-panel-list">
      <div
        className="threads-list-container"
        style={{
          height: `${rowVirtualizer.getTotalSize() + 44}px`,
        }}
      >
        {rowVirtualizer
          .getVirtualItems()
          .map((virtualItem) =>
            thData[virtualItem.index] ? (
              <ThreadsTab
                key={thData[virtualItem.index].id}
                tab={thData[virtualItem.index]}
                size={virtualItem.size}
                start={virtualItem.start}
                dataChannelId={thData[virtualItem.index].id}
                data-index={virtualItem.index}
              />
            ) : null
          )}
        <div
          style={{
            position: 'absolute',
            top: `${rowVirtualizer.getTotalSize()}px`,
            height: '44px',
            width: '100%',
          }}
        />
      </div>
    </div>
  );
};
