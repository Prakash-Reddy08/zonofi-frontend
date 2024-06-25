import React, { useEffect, useMemo, useState } from 'react';
import { ThreadsTab } from './threads-tab';
import { usePubNub } from 'pubnub-react';
import { useGetAllChannelsMetaData } from '@zonofi/pubnub-common';
import {
  ChannelDetails,
  ThreadListItem,
  dispatch,
  getAllThreads,
  getSelectedPrincipalAccount,
  getThreadTabNavigationValue,
  getUnreadMesssageCount,
  getViewOpenThreadsState,
  getWorkspaceId,
  updateCurrentChannel,
  upsertChannel,
  useAppSelector,
  useFilterCustomerThreadMutation,
  getUserData,
} from '@zonofi/seller-rtk-store';

import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import { List } from '@mui/material';
import _ from 'lodash';

interface ThreadsSidePanelListProps {
  selectedIds: string[];
}

export const ThreadsSidePanelList: React.FC<ThreadsSidePanelListProps> = ({
  selectedIds,
}) => {
  const pubnub = usePubNub();
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;
  const { channelMetadata } = useGetAllChannelsMetaData(
    pubnub,
    sellerWorkspaceId || workspaceId
  );
  const userData = useAppSelector(getUserData);
  const [filteredThreadData, setFilteredThreadData] =
    useState<ThreadListItem[]>();

  const { theme } = React.useContext(ThemeContext);
  const [fetchFilteredCustomerThread, filteredCustomerThreadResponse] =
    useFilterCustomerThreadMutation();
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);
  const switchState = useAppSelector(getViewOpenThreadsState);

  const allThreads = Object.values(useAppSelector(getAllThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const threadData: any[] = useMemo(
    () =>
      allThreads
        ?.filter((thread) => (switchState ? thread.isActive !== false : thread))
        ?.filter((thread) => thread.type === threadTabNavigationValue)
        .map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
          hasLatestOrder: thread.hasLatestOrder,
          hasLatestPayment: thread.hasLatestPayment,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
        }))
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [allThreads, switchState, unReadMessagesCount]
  );

  React.useEffect(() => {
    if (
      filteredCustomerThreadResponse?.data &&
      filteredCustomerThreadResponse?.isSuccess
    ) {
      const threadIds = filteredCustomerThreadResponse?.data?.map((x) => x?.id);
      if (filteredCustomerThreadResponse?.data) {
      }
      setFilteredThreadData(
        threadData?.filter((thread) => threadIds?.includes(thread?.id))
      );
    } else {
      setFilteredThreadData(threadData);
    }
  }, [filteredCustomerThreadResponse]);

  const data = !_.isUndefined(filteredThreadData)
    ? filteredThreadData
    : threadData;

  useEffect(() => {
    if (switchState) dispatch(updateCurrentChannel(''));
  }, [switchState]);

  useEffect(() => {
    fetchFilteredCustomerThread({
      inviteId: userData?.inviteId ?? '',
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      channelType: 'C',
      teamMemberIds: selectedIds,
    });
  }, [selectedIds]);

  return (
    <List
      style={{
        flex: 1,
        height: '100%',
        overflow: 'auto',
      }}
    >
      {_.isEmpty(data) ? (
        <div
          style={{
            ...globalStyles.flexColAlCenterJcCenter,
            ...globalStyles.displayFlex,
            height: '80vh',
          }}
        >
          <img
            src={SHARED_SVGS.NoSearchResults}
            alt=""
            style={{ width: 40, height: 40 }}
          />
          <h1
            style={theme.fontConfig.regular}
            className="comms-font-size-regular"
          >
            No Customer Thread Found.
          </h1>
        </div>
      ) : (
        data.map((tab, index) => (
          <ThreadsTab key={tab.id} tab={tab} index={index} />
        ))
      )}
    </List>
  );
};
