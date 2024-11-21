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
import { useGetAllChannelsMetaData } from '@zonofi/chats-common';
import { isEmpty, isUndefined } from 'lodash';
import { useVirtualizer } from '@tanstack/react-virtual';

interface ThreadsSidePanelListProps {
  isArchivedShow?: boolean;
}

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

  useGetAllChannelsMetaData([sellerWorkspaceId || workspaceId || '']);
  const customerThreads = Object.values(getCustomerThreads(store.getState()));
  const issueThreads = Object.values(getIssueThreads(store.getState()));
  const groupThreads = Object.values(getGroupThreads(store.getState()));
  const closedIssues = Object.values(getClosedIssueThreads(store.getState()));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const threadDataMap: Partial<Record<ChannelTypeEnum, ChannelDetails[]>> =
    useMemo(
      () => ({
        [ChannelTypeEnum.CUSTOMERTHREAD]: customerThreads,
        [ChannelTypeEnum.GROUPTHREAD]: groupThreads,
        [ChannelTypeEnum.ISSUETHREAD]: issueThreads,
      }),
      [customerThreads, groupThreads, issueThreads]
    );

  const dataToDisplay = useMemo(() => {
    let threadData = threadDataMap?.[threadTabNavigationValue] || [];
    if (isArchivedShow) {
      threadData = closedIssues;
    }
    if (appliedFilters?.filteredChannels?.length !== 0) {
      threadData = threadData?.filter((i) =>
        appliedFilters?.filteredChannels?.includes(i?.id)
      );
    }
    return threadData.sort(
      (a, b) =>
        Number(b.latestMessageTimeToken || '0') -
        Number(a.latestMessageTimeToken || '0')
    );
  }, [
    isArchivedShow,
    threadDataMap,
    threadTabNavigationValue,
    closedIssues,
    appliedFilters?.filteredChannels,
  ]);

  const rowVirtualizer = useVirtualizer({
    count: dataToDisplay.length,
    getScrollElement: () => listRef.current,
    estimateSize: useCallback(() => 75, []), // Estimated height of each row
    overscan: 5, // Number of items to render outside of the visible area
  });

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
            key={dataToDisplay[virtualItem.index].id}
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
