import React, { useEffect, useMemo } from 'react';
import { ThreadsTab } from './threads-tab';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getThreadTabNavigationValue,
  getUnreadMesssageCount,
  getWorkspaceId,
  upsertChannel,
  useAppSelector,
  ChannelDetails,
  IssueStatus,
  ChannelTypeEnum,
  getCustomerThreads,
  getIssueThreads,
  getGroupThreads,
  getAppliedThreadsFilter,
  store,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useGetAllChannelsMetaData } from '@zonofi/chats-common';
import { isEmpty, isUndefined } from 'lodash';

interface ThreadsSidePanelListProps {
  isArchivedShow?: boolean;
}

export const ThreadsSidePanelList: React.FC<ThreadsSidePanelListProps> = ({
  isArchivedShow = false,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;

  const { theme } = React.useContext(ThemeContext);
  const { channelMetadata } = useGetAllChannelsMetaData(
    sellerWorkspaceId || workspaceId
  );
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  useEffect(() => {
    for (const chId in unReadMessagesCount) {
      const channel = {
        ...channelMetadata[chId],
        unreadCount: unReadMessagesCount[chId].count,
      };
      channelMetadata[chId] = channel;
    }
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata, unReadMessagesCount]);

  const customerThreads = Object.values(getCustomerThreads(store.getState()));
  const allIssueThreads = Object.values(getIssueThreads(store.getState()));
  const issueThreads = useMemo(
    () =>
      allIssueThreads.filter(
        (thread) =>
          thread.issueStatus !== IssueStatus.CLOSED ||
          (thread.unreadCount || 0) > 0
      ),
    [allIssueThreads]
  );
  const groupThreads = Object.values(getGroupThreads(store.getState()));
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

  const threadData: ChannelDetails[] = useMemo(
    () =>
      (threadDataMap?.[threadTabNavigationValue] || [])
        ?.map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
          action: thread.action,
        }))
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [threadDataMap, threadTabNavigationValue, unReadMessagesCount]
  );

  const dataToDisplay = useMemo(() => {
    if (isArchivedShow) {
      return allIssueThreads?.filter(
        (x) => x.issueStatus === IssueStatus.CLOSED
      );
    }
    if (appliedFilters?.filteredChannels?.length !== 0) {
      return threadData?.filter((i) =>
        appliedFilters?.filteredChannels?.includes(i?.id)
      );
    }
    return threadData;
  }, [
    isArchivedShow,
    threadData,
    allIssueThreads,
    appliedFilters?.filteredChannels,
  ]);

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
    <div className="threads-side-panel-list">
      {dataToDisplay
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        )
        .map((tab) => (
          <ThreadsTab key={tab.id} tab={tab} />
        ))}
    </div>
  );
};
