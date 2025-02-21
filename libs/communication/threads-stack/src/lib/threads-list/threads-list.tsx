import { useVirtualizer } from '@tanstack/react-virtual';
import {
  ChannelCustomType,
  sortThreads,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import {
  ChannelDetails,
  ChannelTypeEnum,
  getAppliedThreadsFilter,
  getClosedIssueThreads,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { isEmpty, isUndefined } from 'lodash';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { ThreadsTab } from './threads-tab';

interface ThreadsListProps {
  type: ChannelTypeEnum;
  isArchived?: boolean;
}

const ThreadTabTypeMap: Partial<Record<ChannelTypeEnum, ChannelCustomType>> = {
  [ChannelTypeEnum.CUSTOMERTHREAD]: ChannelCustomType.CustomerThread,
  [ChannelTypeEnum.ISSUETHREAD]: ChannelCustomType.IssueThread,
  [ChannelTypeEnum.GROUPTHREAD]: ChannelCustomType.GroupThread,
};

export const ThreadsList: React.FC<ThreadsListProps> = ({
  type,
  isArchived = false,
}) => {
  const { theme } = useContext(ThemeContext);

  const listRef = useRef<HTMLDivElement>(null);
  const { filteredChannels = [] } =
    useAppSelector(getAppliedThreadsFilter) || {};

  const customerThreads = useAppSelector(getCustomerThreads);
  const issueThreads = useAppSelector(getIssueThreads);
  const groupThreads = useAppSelector(getGroupThreads);
  const closedIssues = useAppSelector(getClosedIssueThreads);

  const { fetchChannelMetadata, hasNextPage, fetchChannelMetadataByIds } =
    useGetPaginatedThreadsList(ThreadTabTypeMap[type] as ChannelCustomType);

  const threadsData: ChannelDetails[] = useMemo(() => {
    const dataMap: Partial<Record<ChannelTypeEnum, ChannelDetails[]>> = {
      [ChannelTypeEnum.CUSTOMERTHREAD]: customerThreads,
      [ChannelTypeEnum.GROUPTHREAD]: groupThreads,
      [ChannelTypeEnum.ISSUETHREAD]: issueThreads,
    };
    return sortThreads(dataMap?.[type] || []);
  }, [customerThreads, groupThreads, issueThreads, type]);

  const data = useMemo(() => {
    if (isArchived) return sortThreads(closedIssues);
    if (filteredChannels?.length > 0) {
      const filtered = threadsData?.filter(({ id }) =>
        filteredChannels.includes(id)
      );
      const notFoundIds = threadsData
        .filter((x) => !filtered?.includes(x))
        .map(({ id }) => id);
      if (notFoundIds.length) fetchChannelMetadataByIds(notFoundIds);

      if (filtered.length !== filteredChannels.length) {
        const foundIds = filtered.map(({ id }) => id);
        const notFoundIds = filteredChannels.filter(
          (x) => !foundIds.includes(x)
        );
        if (notFoundIds.length) fetchChannelMetadataByIds(notFoundIds);
      }

      return sortThreads(filtered);
    }
    return sortThreads(threadsData);
  }, [closedIssues, filteredChannels, isArchived, threadsData]);

  const estimateSize = useCallback(
    () => (type === ChannelTypeEnum.ISSUETHREAD ? 78 : 72),
    [type]
  );

  const rowVirtualizer = useVirtualizer({
    count: data.length + (hasNextPage ? 1 : 0),
    getScrollElement: () => listRef.current,
    estimateSize: estimateSize,
    overscan: 5,
  });

  useEffect(() => {
    const lastItem = rowVirtualizer.getVirtualItems().at(-1);
    const isCloseToBottom = lastItem ? lastItem.index >= data.length - 5 : true;

    if (isCloseToBottom && hasNextPage) {
      fetchChannelMetadata();
    }
  }, [data.length, hasNextPage, rowVirtualizer.getVirtualItems()]);

  const scrollToTop = useCallback(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = 0;
    rowVirtualizer.scrollToIndex(0, { align: 'start' });
  }, [rowVirtualizer]);

  useEffect(() => {
    scrollToTop();
  }, [scrollToTop, type]);

  return isEmpty(data) || isUndefined(data) ? (
    <div className="threads-side-panel-list-empty-screen">
      <img
        src={SHARED_SVGS.NoSearchResults}
        alt=""
        style={{ width: 40, height: 40 }}
      />
      <span
        style={theme.fontConfig.regular}
        className="comms-font-size-regular"
      >
        No Threads Found.
      </span>
    </div>
  ) : (
    <div ref={listRef} className="threads-side-panel-list">
      <div
        className="threads-list-container"
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
        }}
      >
        {rowVirtualizer
          .getVirtualItems()
          .map((virtualItem) =>
            data[virtualItem.index] ? (
              <ThreadsTab
                key={data[virtualItem.index].id}
                tab={data[virtualItem.index]}
                size={virtualItem.size}
                start={virtualItem.start}
              />
            ) : null
          )}
      </div>
    </div>
  );
};
