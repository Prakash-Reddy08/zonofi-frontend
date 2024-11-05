import React, { useEffect, useMemo, useState } from 'react';
import { ThreadsTab } from './threads-tab';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getThreadTabNavigationValue,
  getUnreadMesssageCount,
  getWorkspaceId,
  upsertChannel,
  useAppSelector,
  Enquiry,
  getCurrentChannelId,
  OrderAction,
  ChannelDetails,
  IssueStatus,
  ChannelTypeEnum,
  getCustomerThreads,
  getIssueThreads,
  getGroupThreads,
  getAppliedThreadsFilter,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  useGetChannelDetails,
  useGetAllChannelsMetaData,
} from '@zonofi/chats-common';
import { isEmpty, isUndefined } from 'lodash';
import { List } from '@mui/material';

interface ThreadsSidePanelListProps {
  selectedIds: string[];
  orderTags: OrderAction[];
  isArchivedShow?: boolean;
}

export const ThreadsSidePanelList: React.FC<ThreadsSidePanelListProps> = ({
  selectedIds,
  orderTags,
  isArchivedShow = false,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;
  const [filteredThreadData, setFilteredThreadData] = useState<
    ChannelDetails[]
  >([]);

  const { theme } = React.useContext(ThemeContext);
  const { channelMetadata } = useGetAllChannelsMetaData(
    sellerWorkspaceId || workspaceId
  );
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);

  // console.log(channelMetadata, 'channelMetadata');
  useEffect(() => {
    const startTime = performance.now();

    // const updatedChannelMetadata = Object.keys(unReadMessagesCount).reduce(
    //   (acc, chId) => ({
    //     ...acc,
    //     [chId]: {
    //       ...channelMetadata[chId],
    //       unreadCount: unReadMessagesCount.get(chId)?.count || 0,
    //     },
    //   }),
    //   channelMetadata
    // );

    // dispatch(upsertChannel(updatedChannelMetadata));
    const endTime = performance.now();
    console.log(`Filter execution time: ${endTime - startTime}ms`);
  }, [channelMetadata, unReadMessagesCount]);

  const customerThreads = Object.values(useAppSelector(getCustomerThreads));
  const allIssueThreads = Object.values(useAppSelector(getIssueThreads));
  const issueThreads = allIssueThreads.filter(
    (thread) =>
      thread.issueStatus !== IssueStatus.CLOSED || (thread.unreadCount || 0) > 0
  );
  const groupThreads = Object.values(useAppSelector(getGroupThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const currentChannelId = useAppSelector(getCurrentChannelId);

  const { getChannelDetails } = useGetChannelDetails({});

  const isUUID = (str: string) => {
    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidPattern.test(str);
  };

  const threadDataMap: Partial<Record<ChannelTypeEnum, ChannelDetails[]>> =
    useMemo(
      () => ({
        [ChannelTypeEnum.CUSTOMERTHREAD]: customerThreads,
        [ChannelTypeEnum.GROUPTHREAD]: groupThreads,
        [ChannelTypeEnum.ISSUETHREAD]: issueThreads,
      }),
      [customerThreads, groupThreads, issueThreads]
    );

  const threadData: ChannelDetails[] = useMemo(() => {
    console.log(threadDataMap, 'threadDataMap');
    return (threadDataMap?.[threadTabNavigationValue] || [])
      ?.map((thread) => ({
        ...thread,
        unreadCount: unReadMessagesCount.get(thread.id)?.count || 0,
        hasPriceListEnquiry: thread.hasPriceListEnquiry,
        action: thread.action,
      }))
      .sort(
        (a, b) =>
          Number(b.latestMessageTimeToken || '0') -
          Number(a.latestMessageTimeToken || '0')
      );
  }, [threadDataMap, threadTabNavigationValue, unReadMessagesCount]);

  const getFilteredTagsData = (data: ChannelDetails[]) => {
    const filteredTagsData = data?.filter((x) =>
      x?.action
        ? selectedIds?.includes(x?.action)
        : selectedIds?.includes(Enquiry.priceEnquiry) && x?.hasPriceListEnquiry
    );
    return filteredTagsData;
  };

  const getDataFilteredByCustomer = (data: ChannelDetails[]) => {
    return data.filter(
      (obj) => obj?.customerId && selectedIds.includes(obj?.customerId)
    );
  };

  const getDataFilteredByTransactionType = (
    data: ChannelDetails[],
    selectedFilterIds: string[]
  ) => {
    return data.filter(
      (obj) =>
        obj?.transactionType && selectedFilterIds.includes(obj?.transactionType)
    );
  };

  const fetchChannelDetails = () => {
    getChannelDetails(currentChannelId);
  };

  const dataToDisplay = useMemo(() => {
    if (selectedIds?.filter((i) => i !== 'all')?.length > 0) {
      return filteredThreadData;
    }
    if (isArchivedShow) {
      return allIssueThreads?.filter(
        (x) => x.issueStatus === IssueStatus.CLOSED
      );
    }
    if (appliedFilters?.filteredChannels?.length !== 0) {
      return threadData?.filter((i) =>
        appliedFilters?.filteredChannels?.includes(i?.id)
      );
    }
    return threadData;
  }, [
    selectedIds,
    isArchivedShow,
    threadData,
    filteredThreadData,
    allIssueThreads,
    appliedFilters?.filteredChannels,
  ]);

  useEffect(() => {
    let filterResults = threadData;
    if (selectedIds?.some((x) => isUUID(x))) {
      filterResults = getDataFilteredByCustomer(filterResults);
    }
    if (selectedIds?.some((x) => (orderTags as string[])?.includes(x))) {
      filterResults = getFilteredTagsData(filterResults);
    }
    const onlyTransactionTypeSelectedIds = selectedIds?.filter(
      (x) => !(orderTags as string[])?.includes(x) && !isUUID(x)
    );

    if (onlyTransactionTypeSelectedIds?.length !== 0) {
      filterResults = getDataFilteredByTransactionType(
        filterResults,
        onlyTransactionTypeSelectedIds
      );
    }
    setFilteredThreadData(filterResults);
  }, [selectedIds, JSON.stringify(dataToDisplay), isArchivedShow]);

  useEffect(() => {
    fetchChannelDetails();
  }, [currentChannelId]);

  console.log(dataToDisplay, 'dataToDisplay');

  return isEmpty(dataToDisplay) || isUndefined(dataToDisplay) ? (
    <div className="threads-side-panel-list-empty-screen">
      <img
        src={SHARED_SVGS.NoSearchResults}
        alt=""
        style={{ width: 40, height: 40 }}
      />
      <span
        style={theme.fontConfig.regular}
        className="comms-font-size-regular"
      >
        No Threads Found.
      </span>
    </div>
  ) : (
    <List className="threads-side-panel-list">
      {dataToDisplay
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        )
        .map((tab, index) => (
          <ThreadsTab key={tab.id} tab={tab} />
        ))}
    </List>
  );
};;
