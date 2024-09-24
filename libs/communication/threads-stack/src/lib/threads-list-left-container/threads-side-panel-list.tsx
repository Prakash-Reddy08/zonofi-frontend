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
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import { List } from '@mui/material';
import {
  useGetChannelDetails,
  useGetAllChannelsMetaData,
} from '@zonofi/chats-common';
import { isEmpty, isUndefined } from 'lodash';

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
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;
  const { channelMetadata } = useGetAllChannelsMetaData(
    sellerWorkspaceId || workspaceId
  );
  const [filteredThreadData, setFilteredThreadData] = useState<
    ChannelDetails[]
  >([]);

  const { theme } = React.useContext(ThemeContext);
  // const [fetchFilteredCustomerThread, filteredCustomerThreadResponse] =
  //   useFilterCustomerThreadMutation();
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);

  const customerThreads = Object.values(useAppSelector(getCustomerThreads));
  const issueThreads = Object.values(useAppSelector(getIssueThreads));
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
        [ChannelTypeEnum.ISSUETHREAD]: issueThreads.filter(
          (thread) =>
            thread?.issueStatus !== IssueStatus.CLOSED ||
            (thread?.unreadCount || 0) > 0
        ),
        [ChannelTypeEnum.GROUPTHREAD]: groupThreads,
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
        : true ||
          (selectedIds?.includes(Enquiry.priceEnquiry) &&
            x?.hasPriceListEnquiry)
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
      return issueThreads?.filter((x) => x.issueStatus === IssueStatus.CLOSED);
    }
    return threadData;
  }, [
    selectedIds,
    isArchivedShow,
    threadData,
    filteredThreadData,
    issueThreads,
  ]);

  useEffect(() => {
    let filterResults = dataToDisplay;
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

  return (
    <List
      style={{
        flex: 1,
        height: '100%',
        overflow: 'auto',
      }}
    >
      {isEmpty(dataToDisplay) || isUndefined(dataToDisplay) ? (
        <div
          style={{
            ...globalStyles.flexColAlCenterJcCenter,
            ...globalStyles.displayFlex,
            height: '80vh',
          }}
        >
          <img
            src={SHARED_SVGS.NoSearchResults}
            alt=""
            style={{ width: 40, height: 40 }}
          />
          <h1
            style={theme.fontConfig.regular}
            className="comms-font-size-regular"
          >
            No Threads Found.
          </h1>
        </div>
      ) : (
        dataToDisplay
          .sort(
            (a, b) =>
              Number(b.latestMessageTimeToken || '0') -
              Number(a.latestMessageTimeToken || '0')
          )
          .map((tab, index) => (
            <ThreadsTab
              key={tab.id}
              tab={tab}
              index={index}
              orderTags={orderTags}
            />
          ))
      )}
    </List>
  );
};
