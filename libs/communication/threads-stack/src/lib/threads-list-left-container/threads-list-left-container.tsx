import React, { useEffect, useState } from 'react';
import { globalStyles } from '@zonofi/shared';
import {
  ThreadsSidePanelHeader,
  ThreadSideArchivedHeader,
} from '../threads-side-panel-header';
import {
  dispatch,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  updateCurrentChannel,
} from '@zonofi/seller-rtk-store';
import './styles.scss';
import { ThreadArchivedContainer } from '../thread-archived-container/thread-archived-container';
import { ThreadsNavigatorView } from '../threads-navigator-view';
import { ConnectedAccountsDisplay } from '@zonofi/chats-web';

export const ThreadsListLeftContainer: React.FC = () => {
  const [isArchivedShow, setIsArchivedShow] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(updateChannelListSearchQuery(''));
      dispatch(resetUpdateChannelListForUnread());
    };
  }, []);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
      }}
      className="comms-threads-list-container"
    >
      {isArchivedShow ? (
        <ThreadArchivedContainer
          onBack={() => {
            setIsArchivedShow(false);
            dispatch(updateCurrentChannel(''));
          }}
        />
      ) : (
        <>
          <ThreadsSidePanelHeader />
          <ThreadsNavigatorView />
          <ThreadSideArchivedHeader
            onClickView={() => {
              setIsArchivedShow(true);
            }}
          />

          {/* <ConnectedAccountsDisplay 
            onBack={() => {}}
          /> */}
        </>
      )}
    </div>
  );
};
