import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getUserData,
  getWorkspaceId,
  upsertChannel,
  useAppSelector,
  useLazyGetCustomerScheduleQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { useCallback, useEffect, useRef, useState } from 'react';
import { isEmpty, uniqBy } from 'lodash';
import {
  ChannelLastTimeMetadata,
  ChannelUnreadCountEntry,
  getCustomerTagList,
  useGetUnreadCount,
} from '@zonofi/chats-common';

export const useGetSalesCustomers = () => {
  const [fetchCustomerSchedule, customerScheduleResponse] =
    useLazyGetCustomerScheduleQuery();
  const { fetchUnreadMessageCount } = useGetUnreadCount();
  const workspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const { config, nextPage, pageNo, paginate, resetPageNo, stopPagination } =
    usePagination();
  const [customers, setCustomers] = useState<ChannelDetails[]>([]);
  const unreadCountInputDataRef = useRef<ChannelUnreadCountEntry>({
    channels: [],
    timetokens: [],
    metadata: {},
  });

  const fetchSalesCustomer = ({ refresh }: { refresh?: boolean }) => {
    if (refresh) resetPageNo();
    fetchCustomerSchedule({
      sellerWorkspaceId: workspaceId,
      teamMemberId: teamMemberId || '',
      pageNo: refresh ? 1 : pageNo,
      pageSize: 100,
    });
  };

  const processChannelItem = useCallback((channel: Partial<ChannelDetails>) => {
    const channelId = channel.id;
    if (!channelId) return;
    dispatch(upsertChannel({ [channelId]: channel }));
    if (!unreadCountInputDataRef.current.channels.includes(channelId)) {
      const { type = '', lastVisitedTimeToken = '' } = channel || {};
      if (!isEmpty(lastVisitedTimeToken)) {
        const lastVisited = `${lastVisitedTimeToken}${'0'.repeat(
          17 - lastVisitedTimeToken.length
        )}`;
        const metadata: ChannelLastTimeMetadata = {
          type: type,
          lastTimetoken: lastVisited,
        };
        unreadCountInputDataRef.current.channels.push(channelId);
        unreadCountInputDataRef.current.timetokens.push(lastVisited);
        unreadCountInputDataRef.current.metadata[channelId] = metadata;
      }
    }
  }, []);

  const parseData = useCallback(() => {
    const customerGroupMembers = customerScheduleResponse?.data?.data || [];
    const dataAsThreads: ChannelDetails[] = customerGroupMembers.map(
      ({
        companyName,
        isActive,
        name,
        id,
        beatPlanScheduleCustomerId,
        beatPlanScheduleRouteId,
        activity,
      }) => {
        const {
          id: channelId,
          latestMessage,
          latestMessageTimeToken,
          visitedAt,
          tags = [],
          optedOut,
        } = activity || {};
        const result: ChannelDetails = {
          id: channelId ?? '',
          channelName: companyName ?? name,
          type: ChannelTypeEnum.CUSTOMERTHREAD,
          lastVisitedTimeToken: visitedAt ?? '0',
          latestMessage,
          latestMessageTimeToken,
          isLockedCustomer: !isActive,
          customerId: id,
          customerName: name,
          sellerWorkspaceId: workspaceId,
          threadTags: getCustomerTagList(tags),
          optedOut,
          beatPlanScheduleCustomerId,
          beatPlanScheduleRouteId,
        };
        processChannelItem(result);
        return result;
      }
    );
    setCustomers((prevData) => {
      const mergedData =
        pageNo === 1 ? dataAsThreads : [...prevData, ...dataAsThreads];
      if (!customerScheduleResponse?.data?.pagination?.hasNextPage)
        stopPagination();
      return uniqBy(mergedData, 'id');
    });
  }, [customerScheduleResponse?.data]);

  useEffect(() => {
    paginate(
      customerScheduleResponse,
      customerScheduleResponse?.data?.data || [],
      parseData
    );
  }, [customerScheduleResponse]);

  useEffect(() => {
    if (
      unreadCountInputDataRef.current.channels.length ===
      customerScheduleResponse.data?.data.length
    ) {
      fetchUnreadMessageCount(unreadCountInputDataRef.current).finally(() => {
        unreadCountInputDataRef.current = {
          channels: [],
          timetokens: [],
          metadata: {},
        };
      });
    }
  }, [customerScheduleResponse.data?.data]);

  const onSaleListEnd = () => {
    if (
      customerScheduleResponse.data?.pagination &&
      !isEmpty(customerScheduleResponse.data?.pagination)
    ) {
      const pagination = customerScheduleResponse.data?.pagination;
      if (pagination.hasNextPage) nextPage();
      else stopPagination();
    }
  };

  return {
    customers,
    fetchSalesCustomer,
    onSaleListEnd,
    pageNo,
    isSalesCustomerLoading:
      customerScheduleResponse.isUninitialized ||
      customerScheduleResponse.isFetching ||
      customerScheduleResponse.isLoading,
    isPageLoading: config.paginatedLoading,
  };
};
