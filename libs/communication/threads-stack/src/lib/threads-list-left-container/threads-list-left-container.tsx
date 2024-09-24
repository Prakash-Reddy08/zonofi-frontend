import React, { useEffect, useMemo, useState } from 'react';
import { globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelHeader } from './threads-side-panel-header';
import { ThreadsSidePanelList } from './threads-side-panel-list';
import { ThreadSidePanelClearFilter } from './threads-side-panel-clear-filter';
import {
  OrderAction,
  dispatch,
  getAllThreads,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  useAppSelector,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  IssueStatus,
  ChannelDetails,
  updateCurrentChannel,
} from '@zonofi/seller-rtk-store';
import { ThreadSideArchivedHeader } from './threads-side-archived-header';
import ThreadsTabNavigator from '../threads-tab-navigator/threads-tab-navigator';
import './styles.scss';
import { ThreadArchivedContainer } from '../thread-archived-container/thread-archived-container';

const orderTags = [
  OrderAction.orderToBeApproved,
  OrderAction.toBeInvoiced,
  OrderAction.sendPaymentRequest,
  OrderAction.paymentReceived,
];

export const ThreadsListLeftContainer: React.FC<{
  showOrderDrawer: boolean;
}> = ({ showOrderDrawer }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const allThreads = Object.values(useAppSelector(getAllThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const isUUID = (str: string) => {
    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidPattern.test(str);
  };

  const [isArchivedShow, setIsArchivedShow] = useState(false);

  const isTagsApplied = selectedIds?.some((x: any) => orderTags?.includes(x));
  const isTeamMemberApplied = selectedIds?.some((x) => isUUID(x));
  const isTransactionFilterApplied =
    selectedIds?.filter((i) => i !== 'all')?.length > 0 &&
    !isTagsApplied &&
    !isTeamMemberApplied;

  const issueThreadArchivedCount = useMemo(
    () =>
      allThreads
        ?.filter((thread) => thread?.type === ChannelTypeEnum.ISSUETHREAD)
        ?.filter((x) => x?.issueStatus === IssueStatus.CLOSED)?.length,
    [allThreads]
  );

  const appliedFiltersCount = [
    isTagsApplied,
    isTeamMemberApplied,
    isTransactionFilterApplied,
  ].filter(Boolean).length;

  useEffect(() => {
    return () => {
      dispatch(updateChannelListSearchQuery(''));
      dispatch(resetUpdateChannelListForUnread());
    };
  }, []);

  useEffect(() => {
    setSelectedIds([]);
    setIsArchivedShow(false);
  }, [threadTabNavigationValue]);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
      }}
      className={` comms-threads-list-container ${
        showOrderDrawer ? 'comms-threads-list-container-collapse' : ''
      } `}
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
          <ThreadsSidePanelHeader
            setSelectedIds={setSelectedIds}
            selectedIds={selectedIds}
            orderTags={orderTags}
          />
          <ThreadsTabNavigator />
          {selectedIds?.length > 0 && appliedFiltersCount > 0 && (
            <ThreadSidePanelClearFilter
              numOfFilters={appliedFiltersCount}
              clearFilters={() => {
                setSelectedIds([]);
              }}
            />
          )}
          <ThreadsSidePanelList
            selectedIds={selectedIds}
            isArchivedShow={isArchivedShow}
            orderTags={orderTags}
          />
          {threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD &&
            issueThreadArchivedCount > 0 && (
              <ThreadSideArchivedHeader
                onClickView={() => {
                  setSelectedIds([]);
                  setIsArchivedShow(true);
                }}
              />
            )}
        </>
      )}
      {/* <CreateThreadButton /> */}
    </div>
  );
};
