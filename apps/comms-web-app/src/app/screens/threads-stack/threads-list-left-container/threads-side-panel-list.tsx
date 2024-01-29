import React, { useEffect, useMemo } from 'react';
import { ThreadsTab } from './threads-tab';
import { usePubNub } from 'pubnub-react';
import { useGetAllChannelsMetaData } from '@zonofi/shared';
import {
  dispatch,
  getAllThreads,
  getUnreadMesssageCount,
  upsertThread,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const ThreadsSidePanelList: React.FC = () => {
  const pubnub = usePubNub();
  const { channelMetadata } = useGetAllChannelsMetaData(pubnub, 'issuethread');
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  useEffect(() => {
    dispatch(upsertThread(channelMetadata));
  }, [channelMetadata]);
  const allThreads = useAppSelector(getAllThreads);

  const threadData = useMemo(
    () =>
      allThreads
        .map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
        }))
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [allThreads, unReadMessagesCount]
  );

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        overflowY: 'auto',
      }}
    >
      {threadData.map((tab) => (
        <ThreadsTab key={tab.id} tab={tab} />
      ))}
    </div>
  );
};
