import React, { useEffect, useMemo, useState, useCallback } from 'react';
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
  updateCurrentThreadListData,
  getCurrentThreadListData,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  useGetChannelDetails,
  useGetAllChannelsMetaData,
} from '@zonofi/chats-common';
import { isEmpty, isUndefined } from 'lodash';
import { List } from 'react-virtualized';
import { List as MuiList } from '@mui/material';

interface ThreadsSidePanelListProps {
  selectedIds: string[];
  orderTags: OrderAction[];
  isArchivedShow?: boolean;
}

const ThreadsSidePanelList: React.FC<ThreadsSidePanelListProps> = ({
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
  useEffect(() => {
    for (const chId in unReadMessagesCount) {
      const channel = {
        ...channelMetadata[chId],
        unreadCount: unReadMessagesCount[chId].count,
      };
      channelMetadata[chId] = channel;
    }
    dispatch(upsertChannel(channelMetadata));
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

  const threadData: ChannelDetails[] = useMemo(
    () =>
      (threadDataMap?.[threadTabNavigationValue] || [])
        ?.map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
          action: thread.action,
        }))
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [threadDataMap, threadTabNavigationValue, unReadMessagesCount]
  );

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
  const currentThreadListData = useAppSelector(getCurrentThreadListData);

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

    threadData.sort(
      (a, b) =>
        Number(b.latestMessageTimeToken || '0') -
        Number(a.latestMessageTimeToken || '0')
    ).length !== currentThreadListData.length &&
      dispatch(
        updateCurrentThreadListData(
          threadData.sort(
            (a, b) =>
              Number(b.latestMessageTimeToken || '0') -
              Number(a.latestMessageTimeToken || '0')
          )
        )
      );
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

  // Add these constants for virtualization
  const ITEM_HEIGHT = 72; // Adjust based on your ThreadsTab height
  const WINDOW_HEIGHT = 800; // Adjust based on your container height

  // Create a memoized row renderer
  const rowRenderer = useCallback(
    ({ index, style }) => {
      console.log(
        'index',
        index,
        style,
        dataToDisplay,
        'rowRendererisBeingCalled'
      );
      return (
        <div style={style}>
          <ThreadsTab tab={dataToDisplay[index]} />
        </div>
      );
    },
    [dataToDisplay]
  );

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
    // <List
    //   width={400}
    //   height={WINDOW_HEIGHT}
    //   rowCount={10000}
    //   rowHeight={ITEM_HEIGHT}
    //   rowRenderer={rowRenderer}
    //   overscanRowCount={5}
    //   style={{ overflowY: 'scroll' }}
    //   containerStyle={{ overflowY: 'scroll' }}
    //   className="threads-side-panel-list"
    // />
    <MuiList className="threads-side-panel-list">
      {dataToDisplay
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        )
        .map((tab, index) => (
          <ThreadsTab key={tab.id} tab={tab} />
        ))}
    </MuiList>
  );
};
//@ts-ignore
// ThreadsSidePanelList.whyDidYouRender = true;

export { ThreadsSidePanelList };
