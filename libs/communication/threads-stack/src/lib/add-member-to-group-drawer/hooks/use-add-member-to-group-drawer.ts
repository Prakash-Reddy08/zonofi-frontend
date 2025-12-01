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
import { useCallback, useEffect, useState } from 'react';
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
  resetTrigger?: number | string | boolean; // External reset trigger
}

type listVariant = 'teamMembers' | 'customers';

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
    Record<listVariant, { pageNo: number; pageSize: number }>
  >({
    teamMembers: { pageNo: 1, pageSize: paginationSize },
    customers: { pageNo: 1, pageSize: paginationSize },
  });
  const [recordRange, setRecordRange] = useState<
    Record<
      listVariant,
      {
        startRecord: number;
        endRecord: number;
        totalRecords: number;
      }
    >
  >({
    teamMembers: { startRecord: 0, endRecord: 0, totalRecords: 0 },
    customers: { startRecord: 0, endRecord: 0, totalRecords: 0 },
  });
  const [selected, setSelected] = useState<Record<listVariant, any[]>>({
    teamMembers: [],
    customers: [],
  });
  const [pageData, setPageData] = useState<
    Record<listVariant, Record<number, any[]>>
  >({
    teamMembers: {},
    customers: {},
  });
  const [currentVariant, setCurrentVariant] =
    useState<listVariant>('teamMembers');
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const [fetchTeamMembersReq, fetchTeamMembersRes] =
    useLazyGetChannelMembersSentInviteQuery();
  const [fetchCustomersReq, fetchCustomersRes] = useLazyGetCustomerListQuery();
  const [addMembersReq, addMembersRes] = useCreateGroupThreadMutation();
  const [updateGroupMembersReq, updateGroupMembersRes] =
    useUpdateGroupMembersMutation();
  const { getChannelDetails } = useGetChannelDetails({});

  const tabs = ['Team Members', 'Customers'];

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

  const onAddClick = () => {
    updateGroupMembersReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        channelId: dataForInternalHandler?.channelId || '',
        groupMembers: {
          updateMembers: [
            ...selected.teamMembers.map((member) => ({
              teamMemberId: member.id,
              mobile: member.mobile,
              role: member.role,
              displayName: member.displayName,
            })),
            ...selected.customers.map((customer) => ({
              customerId: customer.id,
              mobile: customer.mobile,
              displayName: customer.name,
            })),
          ],
        },
      },
    });
  };

  const fetchChannelDetails = () => {
    getChannelDetails(channel?.id ?? '');
  };

  const fetchTeamMembersCall = useCallback(() => {
    fetchTeamMembersReq({
      sellerWorkspaceId: workspaceId,
      page: pagination.teamMembers.pageNo,
      pageSize: pagination.teamMembers.pageSize,
      ...(searchKey && { searchKey: searchKey }),
    });
  }, [
    fetchTeamMembersReq,
    pagination.teamMembers.pageNo,
    pagination.teamMembers.pageSize,
    searchKey,
    workspaceId,
  ]);

  const fetchCustomersCall = useCallback(() => {
    fetchCustomersReq({
      workspaceId: workspaceId,
      pageNo: pagination.customers.pageNo,
      pageSize: pagination.customers.pageSize,
      ...(searchKey && { searchKey: searchKey }),
    });
  }, [
    fetchCustomersReq,
    pagination.customers.pageNo,
    pagination.customers.pageSize,
    searchKey,
    workspaceId,
  ]);

  const clearCustomerSelection = useCallback(() => {
    setSelected((prev) => ({ ...prev, customers: [] }));
  }, []);

  const clearPageSelection = () => {
    const currentPageData =
      pageData[currentVariant][pagination[currentVariant].pageNo] || [];
    const currentPageIds = new Set(currentPageData.map((item) => item.id));

    setSelected((prev) => ({
      ...prev,
      [currentVariant]: prev[currentVariant].filter(
        (item) => !currentPageIds.has(item.id)
      ),
    }));
  };

  const clearTeamMemberSelection = useCallback(() => {
    setSelected((prev) => ({ ...prev, teamMembers: [] }));
  }, []);

  const clearSelection = useCallback(() => {
    clearTeamMemberSelection();
    clearCustomerSelection();
  }, [clearCustomerSelection, clearTeamMemberSelection]);

  const toggleSelect = (item: any) => {
    setSelected((prev) => {
      const currentList = prev[currentVariant];
      const existingIndex = currentList.findIndex((x) => x.id === item.id);

      const newList =
        existingIndex !== -1
          ? currentList.filter((x) => x.id !== item.id)
          : multiSelect
            ? [...currentList, item]
            : [item];

      return {
        ...prev,
        [currentVariant]: newList,
      };
    });
  };

  const onSearchKeyEnter = useCallback(() => {
    if (currentVariant === 'teamMembers') {
      fetchTeamMembersCall();
      setPageNo(1);
    } else if (currentVariant === 'customers') {
      fetchCustomersCall();
      setPageNo(1);
    }
  }, [currentVariant, fetchCustomersCall, fetchTeamMembersCall, setPageNo]);

  useEffect(() => {
    if (drawerVariant === 'customers' || drawerVariant === 'teamMembers') {
      setCurrentVariant(drawerVariant);
    }
  }, [drawerVariant]);

  useEffect(() => {
    if (drawerOpen && currentVariant === 'teamMembers') {
      fetchTeamMembersCall();
    }
  }, [
    currentVariant,
    drawerOpen,
    pagination.teamMembers.pageNo,
    pagination.teamMembers.pageSize,
  ]);

  useEffect(() => {
    if (fetchTeamMembersRes?.isSuccess && fetchTeamMembersRes?.data) {
      const data = fetchTeamMembersRes?.data;
      const newPageData = fetchTeamMembersRes.data.data;

      setPageData((prev) => ({
        ...prev,
        teamMembers: {
          ...prev.teamMembers,
          [data.page]: newPageData,
        },
      }));

      setRecordRange((prev) => ({
        ...prev,
        teamMembers: {
          startRecord: data.startRecord,
          endRecord: data.endRecord,
          totalRecords: data.totalRecords,
        },
      }));
    }
  }, [fetchTeamMembersRes]);

  useEffect(() => {
    if (drawerOpen && currentVariant === 'customers') {
      fetchCustomersCall();
    }
  }, [
    currentVariant,
    drawerOpen,
    pagination.customers.pageNo,
    pagination.customers.pageSize,
  ]);

  useEffect(() => {
    if (!searchActive) {
      if (drawerOpen && currentVariant === 'customers') {
        fetchCustomersCall();
      }
      if (drawerOpen && currentVariant === 'teamMembers') {
        fetchTeamMembersCall();
      }
    }
  }, [drawerOpen, searchActive]);

  useEffect(() => {
    if (fetchCustomersRes?.isSuccess && fetchCustomersRes?.data) {
      const data = fetchCustomersRes?.data;
      const newPageData = fetchCustomersRes.data.customers ?? [];

      setPageData((prev) => ({
        ...prev,
        customers: {
          ...prev.teamMembers,
          [pagination?.customers?.pageNo]: newPageData,
        },
      }));

      setRecordRange((prev) => ({
        ...prev,
        customers: {
          startRecord: data.startRecord ?? 0,
          endRecord: data.endRecord ?? 0,
          totalRecords: data.totalCount ?? 0,
        },
      }));
    }
  }, [fetchCustomersRes]);

  useEffect(() => {
    if (updateGroupMembersRes.isSuccess) {
      clearSelection();
      closeDrawer();
      fetchChannelDetails();
    }
  }, [updateGroupMembersRes]);

  useEffect(() => {
    if (drawerOpen) {
      if (!groupTeamMembers || groupTeamMembers.length === 0) {
        setSelected((prev) => ({
          ...prev,
          teamMembers: [],
        }));
        return;
      }

      setSelected((prev) => ({
        ...prev,
        teamMembers: groupTeamMembers,
      }));
    }
  }, [drawerOpen, groupTeamMembers]);

  useEffect(() => {
    if (drawerOpen) {
      if (!groupCustomers || groupCustomers.length === 0) {
        setSelected((prev) => ({
          ...prev,
          customers: [],
        }));
        return;
      }

      setSelected((prev) => ({
        ...prev,
        customers: groupCustomers,
      }));
    }
  }, [drawerOpen, groupCustomers]);

  useEffect(() => {
    if (resetDrawerState) {
      clearSelection();
      setPageNo(1);
      setPageSize(paginationSize);
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
    }
  }, [
    resetDrawerState,
    paginationSize,
    clearSelection,
    setPageNo,
    setPageSize,
  ]);

  useEffect(() => {
    if (resetTrigger) {
      clearSelection();
      setPageNo(1);
      setPageSize(paginationSize);
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
    }
  }, [resetTrigger, clearSelection, setPageNo, setPageSize, paginationSize]);

  useEffect(() => {
    if (drawerVariant === 'both') {
      dispatch(updateSearchKey(''));
      selectedTab === 0
        ? setCurrentVariant('teamMembers')
        : setCurrentVariant('customers');
    }
  }, [drawerVariant, selectedTab]);

  return {
    clearCustomerSelection,
    clearPageSelection,
    clearSelection,
    clearTeamMemberSelection,
    currentVariant,
    data:
      currentVariant === 'teamMembers'
        ? fetchTeamMembersRes?.data?.data || []
        : fetchCustomersRes?.data?.customers || [],
    isAdding: addMembersRes?.isLoading,
    isLoading:
      currentVariant === 'teamMembers'
        ? fetchTeamMembersRes?.isFetching
        : fetchCustomersRes?.isFetching,
    lastPage:
      currentVariant === 'teamMembers'
        ? fetchTeamMembersRes?.data?.totalPages
        : fetchCustomersRes?.data?.totalCount,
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
  };
};
