import React, { useEffect, useMemo, useState } from 'react';
import { globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelHeader } from './threads-side-panel-header';
import { ThreadsSidePanelList } from './threads-side-panel-list';
import { ThreadSidePanelClearFilter } from './threads-side-panel-clear-filter';
import {
  OrderAction,
  dispatch,
  resetUpdateChannelListForUnread,
  updateChannelListSearchQuery,
  useAppSelector,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  IssueStatus,
  getIssueThreads,
  updateCurrentChannel,
  useApplyThreadsFilterMutation,
  getWorkspaceId,
  ThreadsAppliedFitlers,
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
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const issueThreads = Object.values(useAppSelector(getIssueThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const isUUID = (str: string) => {
    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidPattern.test(str);
  };

  const [isArchivedShow, setIsArchivedShow] = useState(false);

  const [applyThreadFilter, applyThreadFilterResponse] =
    useApplyThreadsFilterMutation();

  const isTagsApplied = selectedIds?.some((x) =>
    (orderTags as string[])?.includes(x)
  );
  const isTeamMemberApplied = selectedIds?.some((x) => isUUID(x));
  const isTransactionFilterApplied =
    selectedIds?.filter((i) => i !== 'all')?.length > 0 &&
    !isTagsApplied &&
    !isTeamMemberApplied;

  const issueThreadArchivedCount = useMemo(
    () =>
      issueThreads?.filter((x) => x?.issueStatus === IssueStatus.CLOSED)
        ?.length,
    [issueThreads]
  );

  const appliedFiltersCount = [
    isTagsApplied,
    isTeamMemberApplied,
    isTransactionFilterApplied,
  ].filter(Boolean).length;

  const onApplyFilter = (appliedFilters: ThreadsAppliedFitlers) => {
    let channelType =
      threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD
        ? 'C'
        : threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD
        ? 'THT'
        : 'THG';
    const statusList =
      threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD
        ? appliedFilters?.issueThreadTransaction
        : appliedFilters?.transactionStatus;
    applyThreadFilter({
      workspaceId,
      body: {
        channelType,
        teamMemberIds: appliedFilters?.teamMember,
        divisionIds: [],
        cfaIds: [],
        status: statusList,
        customers: appliedFilters?.customer,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const filteredThreadsList = useMemo(() => {
    if (applyThreadFilterResponse?.isSuccess) {
      if ((applyThreadFilterResponse?.data as any)?.error) {
        return;
      }
      if (applyThreadFilterResponse?.data) {
        return applyThreadFilterResponse?.data?.map((i) => i?.id);
      }
    }
    return [];
  }, [applyThreadFilterResponse]);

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
            onApplyFilter={onApplyFilter}
            applyingFilter={applyThreadFilterResponse?.isLoading}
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
            filteredThreadsList={filteredThreadsList}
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
