import React, { useEffect } from 'react';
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

  const threadData = useAppSelector(getAllThreads).map((thread) => ({
    ...thread,
    unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
  }));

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
