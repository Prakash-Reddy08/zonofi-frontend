import React, { useEffect, useState } from 'react';
import { ALL_ROUTES, globalStyles, SHARED_SVGS } from '@zonofi/shared';
import {
  ThreadsSidePanelHeader,
  ThreadSideArchivedHeader,
} from '../threads-side-panel-header';
import {
  ChannelTypeEnum,
  dispatch,
  getThreadTabNavigationValue,
  resetUpdateChannelListForUnread,
  ThreadTypeEnum,
  updateChannelListSearchQuery,
  updateCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import './styles.scss';
import { ThreadArchivedContainer } from '../thread-archived-container/thread-archived-container';
import { ThreadsNavigatorView } from '../threads-navigator-view';
import { ZoButton } from '@zonofi/zo-components';
import { useLocation } from 'react-router-dom';

interface ThreadsListLeftContainerProps {
  onOpenCreateGroupDrawer: () => void;
}

export const ThreadsListLeftContainer: React.FC<
  ThreadsListLeftContainerProps
> = ({ onOpenCreateGroupDrawer }) => {
  const location = useLocation();
  const [isArchivedShow, setIsArchivedShow] = useState(false);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const getInitialValue = (): ThreadTypeEnum => {
    if (location.pathname === ALL_ROUTES.THREAD_GROUPS_ROUTE.path) {
      return ChannelTypeEnum.GROUPTHREAD;
    }
    // For /admin/thread, use Redux state if it's a valid ThreadTypeEnum, otherwise default to CUSTOMERTHREAD
    if (
      threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD ||
      threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD ||
      threadTabNavigationValue === ChannelTypeEnum.GROUPTHREAD
    ) {
      return threadTabNavigationValue as ThreadTypeEnum;
    }
    return ChannelTypeEnum.CUSTOMERTHREAD;
  };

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
          {/* {getInitialValue() === ChannelTypeEnum.GROUPTHREAD && (
            <ZoButton
              onClick={onOpenCreateGroupDrawer}
              startIcon={<img src={SHARED_SVGS.AddCircleWhite} alt="" />}
              className="new-group-btn"
              label={'New Group'}
            />
          )} */}

          {/* <ConnectedAccountsDisplay 
            onBack={() => {}}
          /> */}
        </>
      )}
    </div>
  );
};
