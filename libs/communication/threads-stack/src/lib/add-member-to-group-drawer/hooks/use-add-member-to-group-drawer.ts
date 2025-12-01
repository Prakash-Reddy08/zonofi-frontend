import {
  dispatch,
  getCurrentChannel,
  getPaginationKey,
  getSearchActive,
  getSearchKey,
  getWorkspaceId,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useCreateGroupThreadMutation,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCustomerListQuery,
  useUpdateGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DrawerVariant } from './interface';
import { useGetChannelDetails } from '@zonofi/chats-common';

interface useAddMemberToGroupDrawerProps {
  closeDrawer: () => void;
  dataForInternalHandler?: Record<string, any>;
  drawerOpen: boolean;
  drawerVariant: DrawerVariant;
  groupCustomers: any[];
  groupTeamMembers: any[];
  multiSelect?: boolean;
  resetDrawerState: boolean;
  resetTrigger?: number | string | boolean;
}

type ListVariant = 'teamMembers' | 'customers';

export const useAddMemberToGroupDrawer = ({
  closeDrawer,
  dataForInternalHandler,
  drawerOpen,
  drawerVariant,
  groupCustomers,
  groupTeamMembers,
  multiSelect = true,
  resetDrawerState,
  resetTrigger,
}: useAddMemberToGroupDrawerProps) => {
  const channel = useAppSelector(getCurrentChannel);
  const paginationSize = useAppSelector(getPaginationKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const searchActive = useAppSelector(getSearchActive);

  const [pagination, setPagination] = useState<
    Record<ListVariant, { pageNo: number; pageSize: number }>
  >({
    teamMembers: { pageNo: 1, pageSize: paginationSize },
    customers: { pageNo: 1, pageSize: paginationSize },
  });

  const [recordRange, setRecordRange] = useState<any>({
    teamMembers: { startRecord: 0, endRecord: 0, totalRecords: 0 },
    customers: { startRecord: 0, endRecord: 0, totalRecords: 0 },
  });

  const [selected, setSelected] = useState<Record<ListVariant, any[]>>({
    teamMembers: [],
    customers: [],
  });

  const [currentVariant, setCurrentVariant] =
    useState<ListVariant>('teamMembers');

  const [selectedTab, setSelectedTab] = useState(0);

  const [fetchTeamMembersReq, fetchTeamMembersRes] =
    useLazyGetChannelMembersSentInviteQuery();

  const [fetchCustomersReq, fetchCustomersRes] = useLazyGetCustomerListQuery();

  const [addMembersReq, addMembersRes] = useCreateGroupThreadMutation();

  const [updateGroupMembersReq, updateGroupMembersRes] =
    useUpdateGroupMembersMutation();

  const { getChannelDetails } = useGetChannelDetails({});

  const tabs = useMemo(() => ['Team Members', 'Customers'], []);

  const totalTeamMembersSelected = selected.teamMembers.length;
  const totalCustomersSelected = selected.customers.length;

  const setPageNo = useCallback(
    (page: number) => {
      setPagination((prev) => ({
        ...prev,
        [currentVariant]: { ...prev[currentVariant], pageNo: page },
      }));
    },
    [currentVariant]
  );

  const setPageSize = useCallback(
    (size: number) => {
      setPagination((prev) => ({
        ...prev,
        [currentVariant]: { ...prev[currentVariant], pageSize: size },
      }));
    },
    [currentVariant]
  );

  const onAddClick = useCallback(() => {
    updateGroupMembersReq({
      params: { sellerWorkspaceId: workspaceId },
      body: {
        workspaceId,
        channelId: dataForInternalHandler?.channelId || '',
        groupMembers: {
          updateMembers: [
            ...selected.teamMembers.map((m) => ({
              teamMemberId: m.id,
              mobile: m.mobile,
              role: m.role,
              displayName: m.displayName,
            })),
            ...selected.customers.map((c) => ({
              customerId: c.id,
              mobile: c.mobile,
              displayName: c.name,
            })),
          ],
        },
      },
    });
  }, [
    dataForInternalHandler?.channelId,
    selected.teamMembers,
    selected.customers,
    updateGroupMembersReq,
    workspaceId,
  ]);

  const fetchTeamMembersCall = useCallback(() => {
    fetchTeamMembersReq({
      sellerWorkspaceId: workspaceId,
      page: pagination.teamMembers.pageNo,
      pageSize: pagination.teamMembers.pageSize,
      ...(searchKey && { searchKey }),
    });
  }, [fetchTeamMembersReq, pagination.teamMembers, searchKey, workspaceId]);

  const fetchCustomersCall = useCallback(() => {
    fetchCustomersReq({
      workspaceId,
      pageNo: pagination.customers.pageNo,
      pageSize: pagination.customers.pageSize,
      ...(searchKey && { searchKey }),
    });
  }, [fetchCustomersReq, pagination.customers, searchKey, workspaceId]);

  const clearSelection = useCallback(() => {
    setSelected({ teamMembers: [], customers: [] });
  }, []);

  const toggleSelect = useCallback(
    (item: any) => {
      setSelected((prev) => {
        const list = prev[currentVariant];
        const exists = list.some((x) => x.id === item.id);
        return {
          ...prev,
          [currentVariant]: exists
            ? list.filter((x) => x.id !== item.id)
            : multiSelect
              ? [...list, item]
              : [item],
        };
      });
    },
    [currentVariant, multiSelect]
  );

  const onSearchKeyEnter = useCallback(() => {
    currentVariant === 'teamMembers'
      ? fetchTeamMembersCall()
      : fetchCustomersCall();
    setPageNo(1);
  }, [currentVariant, fetchCustomersCall, fetchTeamMembersCall, setPageNo]);

  useEffect(() => {
    if (drawerOpen) {
      currentVariant === 'teamMembers'
        ? fetchTeamMembersCall()
        : fetchCustomersCall();
    }
  }, [
    drawerOpen,
    currentVariant,
    pagination.teamMembers,
    pagination.customers,
  ]);

  useEffect(() => {
    if (!searchActive && drawerOpen) {
      currentVariant === 'teamMembers'
        ? fetchTeamMembersCall()
        : fetchCustomersCall();
    }
  }, [drawerOpen, searchActive]);

  useEffect(() => {
    if (updateGroupMembersRes.isSuccess) {
      clearSelection();
      closeDrawer();
      getChannelDetails(channel?.id ?? '');
    }
  }, [updateGroupMembersRes.isSuccess]);

  useEffect(() => {
    if (drawerVariant === 'both') {
      dispatch(updateSearchKey(''));
      setCurrentVariant(selectedTab === 0 ? 'teamMembers' : 'customers');
    } else {
      setCurrentVariant(drawerVariant);
    }
  }, [drawerVariant, selectedTab]);

  const data = useMemo(() => {
    return currentVariant === 'teamMembers'
      ? fetchTeamMembersRes?.data?.data || []
      : fetchCustomersRes?.data?.customers || [];
  }, [currentVariant, fetchTeamMembersRes?.data, fetchCustomersRes?.data]);

  const lastPage = useMemo(() => {
    return currentVariant === 'teamMembers'
      ? fetchTeamMembersRes?.data?.totalPages || 1
      : Math.ceil(
          (fetchCustomersRes?.data?.totalCount || 0) /
            pagination[currentVariant].pageSize
        );
  }, [currentVariant, fetchTeamMembersRes?.data, fetchCustomersRes?.data]);

  return useMemo(
    () => ({
      clearSelection,
      currentVariant,
      data,
      isAdding: addMembersRes?.isLoading,
      isLoading:
        currentVariant === 'teamMembers'
          ? fetchTeamMembersRes?.isFetching
          : fetchCustomersRes?.isFetching,
      lastPage,
      onAddClick,
      onSearchKeyEnter,
      pageNo: pagination[currentVariant].pageNo,
      pageSize: pagination[currentVariant].pageSize,
      recordRange,
      selected,
      selectedTab,
      setCurrentVariant,
      setPageNo,
      setPageSize,
      setSelected,
      setSelectedTab,
      tabs,
      toggleSelect,
      totalCustomersSelected,
      totalTeamMembersSelected,
    }),
    [
      clearSelection,
      currentVariant,
      data,
      addMembersRes?.isLoading,
      fetchTeamMembersRes?.isFetching,
      fetchCustomersRes?.isFetching,
      lastPage,
      onAddClick,
      onSearchKeyEnter,
      pagination,
      recordRange,
      selected,
      selectedTab,
      tabs,
      toggleSelect,
      totalCustomersSelected,
      totalTeamMembersSelected,
    ]
  );
};
