import React, { useCallback, useMemo } from 'react';
import { ThreadsTab } from './threads-tab';
import {
  getSelectedPrincipalAccount,
  getThreadTabNavigationValue,
  getWorkspaceId,
  useAppSelector,
  ChannelDetails,
  ChannelTypeEnum,
  getCustomerThreads,
  getIssueThreads,
  getGroupThreads,
  getAppliedThreadsFilter,
  store,
  getClosedIssueThreads,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  ChannelCustomType,
  sortThreads,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import { isEmpty, isUndefined } from 'lodash';
import { useVirtualizer } from '@tanstack/react-virtual';

interface ThreadsSidePanelListProps {
  isArchivedShow?: boolean;
}
const ThreadTabTypeMap: Partial<Record<ChannelTypeEnum, ChannelCustomType>> = {
  [ChannelTypeEnum.CUSTOMERTHREAD]: 'customerthread',
  [ChannelTypeEnum.ISSUETHREAD]: 'issuethread',
  [ChannelTypeEnum.GROUPTHREAD]: 'groupthread',
};

export const ThreadsSidePanelList: React.FC<ThreadsSidePanelListProps> = ({
  isArchivedShow = false,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const listRef = React.useRef<HTMLDivElement>(null);
  const workspaceId = getWorkspaceId(store.getState());
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;

  const workspaceIds = useMemo(
    () => (sellerWorkspaceId ? [sellerWorkspaceId] : [workspaceId]),
    [sellerWorkspaceId, workspaceId]
  );

  const customerThreads = Object.values(useAppSelector(getCustomerThreads));
  const issueThreads = Object.values(useAppSelector(getIssueThreads));
  const groupThreads = Object.values(useAppSelector(getGroupThreads));
  const closedIssues = Object.values(useAppSelector(getClosedIssueThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const { fetchChannelMetadata, hasNextPage } = useGetPaginatedThreadsList(
    ThreadTabTypeMap[threadTabNavigationValue] as ChannelCustomType
  );

  const threadsData: ChannelDetails[] = useMemo(() => {
    const dataMap: Partial<Record<ChannelTypeEnum, ChannelDetails[]>> = {
      [ChannelTypeEnum.CUSTOMERTHREAD]: customerThreads,
      [ChannelTypeEnum.GROUPTHREAD]: groupThreads,
      [ChannelTypeEnum.ISSUETHREAD]: issueThreads,
    };
    return sortThreads(dataMap?.[threadTabNavigationValue] || []);
  }, [customerThreads, groupThreads, issueThreads, threadTabNavigationValue]);

  const dataToDisplay = useMemo(() => {
    if (isArchivedShow) {
      return sortThreads(closedIssues);
    }
    if (appliedFilters?.filteredChannels?.length !== 0) {
      const filteredThreads = threadsData?.filter((i) =>
        appliedFilters?.filteredChannels?.includes(i?.id)
      );
      return sortThreads(filteredThreads);
    }
    return sortThreads(threadsData);
  }, [
    isArchivedShow,
    appliedFilters?.filteredChannels,
    threadsData,
    closedIssues,
  ]);

  const rowVirtualizer = useVirtualizer({
    count: dataToDisplay.length + (hasNextPage ? 1 : 0),
    getScrollElement: () => listRef.current,
    estimateSize: useCallback(() => 75, []),
    overscan: 5,
  });

  React.useEffect(() => {
    const lastItem = rowVirtualizer.getVirtualItems().at(-1);
    const isCloseToBottom = lastItem
      ? lastItem.index >= dataToDisplay.length - 5
      : true;

    if (isCloseToBottom && hasNextPage) {
      fetchChannelMetadata();
    }
  }, [dataToDisplay.length, hasNextPage, rowVirtualizer.getVirtualItems()]);

  return isEmpty(dataToDisplay) || isUndefined(dataToDisplay) ? (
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
        {rowVirtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={dataToDisplay[virtualItem.index]?.id}
            className="threads-list-item"
            style={{
              height: `${virtualItem.size}px`,
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            <ThreadsTab tab={dataToDisplay[virtualItem.index]} />
          </div>
        ))}
      </div>
    </div>
  );
};
