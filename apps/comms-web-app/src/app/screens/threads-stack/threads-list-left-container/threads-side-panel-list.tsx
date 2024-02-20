import React, { useEffect, useMemo } from 'react';
import { ThreadsTab } from './threads-tab';
import { usePubNub } from 'pubnub-react';
import { useGetAllChannelsMetaData } from '@zonofi/shared';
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
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {threadData.map((tab) => (
        <ThreadsTab key={tab.id} tab={tab} />
      ))}
    </div>
  );
};
