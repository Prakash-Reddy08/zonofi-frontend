import React, { useEffect, useMemo } from 'react';
import { ThreadsTab } from './threads-tab';
import { usePubNub } from 'pubnub-react';
import { useGetAllChannelsMetaData } from '@zonofi/pubnub-common';
import {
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
} from '@zonofi/seller-rtk-store';
import { List } from '@mui/material';

export const ThreadsSidePanelList: React.FC = () => {
  const pubnub = usePubNub();
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;
  const { channelMetadata } = useGetAllChannelsMetaData(
    pubnub,
    sellerWorkspaceId || workspaceId
  );
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);
  const switchState = useAppSelector(getViewOpenThreadsState);

  const allThreads = Object.values(useAppSelector(getAllThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const threadData = useMemo(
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

  useEffect(() => {
    if (switchState) dispatch(updateCurrentChannel(''));
  }, [switchState]);

  return (
    <List
      style={{
        flex: 1,
        height: '100%',
        overflow: 'auto',
      }}
    >
      {threadData.map((tab, index) => (
        <ThreadsTab key={tab.id} tab={tab} index={index} />
      ))}
    </List>
  );
};
