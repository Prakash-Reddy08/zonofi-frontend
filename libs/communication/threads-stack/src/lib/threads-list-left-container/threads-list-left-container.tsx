import React, { useEffect, useMemo, useState } from 'react';
import { globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelHeader } from './threads-side-panel-header';
import { ThreadsSidePanelList } from './threads-side-panel-list';
import { ThreadSidePanelClearFilter } from './threads-side-panel-clear-filter';
import {
  dispatch,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  useAppSelector,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  IssueStatus,
  getIssueThreads,
  updateCurrentChannel,
  getAppliedThreadsFilter,
  updateAppliedThreadsFitler,
  threadsFiltersInitialState,
} from '@zonofi/seller-rtk-store';
import { ThreadSideArchivedHeader } from './threads-side-archived-header';
import ThreadsTabNavigator from '../threads-tab-navigator/threads-tab-navigator';
import './styles.scss';
import { ThreadArchivedContainer } from '../thread-archived-container/thread-archived-container';

export const ThreadsListLeftContainer: React.FC = () => {
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);
  const [isArchivedShow, setIsArchivedShow] = useState(false);

  const appliedFiltersCount = useMemo(() => {
    return appliedFilters?.filteredChannels?.length;
  }, [appliedFilters]);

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
          <ThreadsTabNavigator onTabPress={() => setIsArchivedShow(false)} />
          {appliedFiltersCount > 0 && (
            <ThreadSidePanelClearFilter
              numOfFilters={appliedFiltersCount}
              clearFilters={() => {
                dispatch(
                  updateAppliedThreadsFitler({
                    threadsFilters: threadsFiltersInitialState,
                  })
                );
              }}
            />
          )}
          <ThreadsSidePanelList isArchivedShow={isArchivedShow} />
          <ThreadSideArchivedHeader
            onClickView={() => {
              setIsArchivedShow(true);
            }}
          />
        </>
      )}
    </div>
  );
};
