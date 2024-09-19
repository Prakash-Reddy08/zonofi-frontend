import React, { useEffect, useMemo, useState } from 'react';
import { ThreadsTab } from './threads-tab';
import {
  ThreadListItem,
  dispatch,
  getAllThreads,
  getSelectedPrincipalAccount,
  getThreadTabNavigationValue,
  getUnreadMesssageCount,
  getWorkspaceId,
  upsertChannel,
  useAppSelector,
  useFilterCustomerThreadMutation,
  getUserData,
  Enquiry,
  getCurrentChannelId,
  OrderAction,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import { List } from '@mui/material';
import _ from 'lodash';
import {
  useGetChannelDetails,
  useGetAllChannelsMetaData,
} from '@zonofi/chats-common';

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
  const userData = useAppSelector(getUserData);
  const [filteredThreadData, setFilteredThreadData] =
    useState<ThreadListItem[]>();

  const { theme } = React.useContext(ThemeContext);
  const [fetchFilteredCustomerThread, filteredCustomerThreadResponse] =
    useFilterCustomerThreadMutation();
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);

  const allThreads = Object.values(useAppSelector(getAllThreads));
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const isUUID = (str: string) => {
    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidPattern.test(str);
  };
  const threadData: any[] = useMemo(
    () =>
      allThreads
        ?.filter((thread) => thread.type === threadTabNavigationValue)
        .map((thread) => ({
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
    [allThreads, unReadMessagesCount]
  );

  const getFilteredTagsData = (data: any[]) => {
    const filteredTagsData = data?.filter((x) =>
      x?.action
        ? selectedIds?.includes(x?.action)
        : true ||
          (selectedIds?.includes(Enquiry.priceEnquiry) &&
            x?.hasPriceListEnquiry)
    );
    return filteredTagsData;
  };

  const getDataFilteredByCustomer = (data: any[]) => {
    return data.filter((obj) => selectedIds.includes(obj?.customerId));
  };

  const getDataFilteredByTransactionType = (data: any[]) => {
    return data.filter((obj) => selectedIds.includes(obj?.transactionType));
  };

  React.useEffect(() => {
    if (
      filteredCustomerThreadResponse?.data &&
      filteredCustomerThreadResponse?.isSuccess
    ) {
      const threadIds = filteredCustomerThreadResponse?.data?.map((x) => x?.id);
      const filteredData = threadData?.filter((thread) =>
        threadIds?.includes(thread?.id)
      );
      const filterResults = getFilteredTagsData(filteredData);
      setFilteredThreadData(filterResults);
    } else if (filteredCustomerThreadResponse?.isError) {
      const filterResults = getFilteredTagsData(threadData);
      setFilteredThreadData(filterResults);
    }
  }, [filteredCustomerThreadResponse]);
  const currentChannelId = useAppSelector(getCurrentChannelId);

  const { getChannelDetails } = useGetChannelDetails({});

  const fetchChannelDetails = () => {
    getChannelDetails(currentChannelId);
  };

  useEffect(() => {
    fetchChannelDetails();
  }, [currentChannelId]);

  const archivedIssueThreads = useMemo(
    () =>
      allThreads
        ?.filter((thread) => thread?.type === ChannelTypeEnum.ISSUETHREAD)
        ?.filter((x) => !x?.isActive),
    [allThreads]
  );

  const nonArchivedIssueThreads = useMemo(
    () =>
      allThreads
        ?.filter((thread) => thread?.type === ChannelTypeEnum.ISSUETHREAD)
        ?.filter((x) => x?.isActive),
    [allThreads]
  );

  const data = !_.isEmpty(filteredThreadData)
    ? filteredThreadData
    : isArchivedShow
    ? archivedIssueThreads
    : threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD
    ? nonArchivedIssueThreads
    : threadData;

  useEffect(() => {
    if (selectedIds?.some((x) => isUUID(x))) {
      let filterResults = getDataFilteredByCustomer(threadData);
      setFilteredThreadData(filterResults);
      // fetchFilteredCustomerThread({
      //   inviteId: userData?.inviteId ?? '',
      //   sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      //   channelType: 'C',
      //   teamMemberIds: selectedIds,
      // });
    } else if (selectedIds?.length > 0) {
      let filterResults = getDataFilteredByTransactionType(threadData);
      setFilteredThreadData(filterResults);
    } else if (selectedIds?.some((x: any) => orderTags?.includes(x))) {
      let filterResults = getFilteredTagsData(threadData);
      console.log('threadData: ', threadData);
      console.log('filterResults: ', filterResults);
      setFilteredThreadData(filterResults);
    } else if (_.isEmpty(selectedIds)) {
      setFilteredThreadData(threadData);
    }
  }, [selectedIds]);

  console.log('filteredThreadData: ', filteredThreadData);

  return (
    <List
      style={{
        flex: 1,
        height: '100%',
        overflow: 'auto',
      }}
    >
      {_.isEmpty(data) || _.isUndefined(data) ? (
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
        data.map((tab, index) => (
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
