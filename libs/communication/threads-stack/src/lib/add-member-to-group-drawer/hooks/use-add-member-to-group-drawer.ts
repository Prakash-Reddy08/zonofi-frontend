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
  const [selected, setSelected] = useState<
    Record<listVariant, Record<number, string[]>>
  >({
    teamMembers: {},
    customers: {},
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
  const { getChannelDetails } = useGetChannelDetails({});

  const tabs = ['Team Members', 'Customers'];

  const totalTeamMembersSelected = Object.values(selected.teamMembers).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

  const totalCustomersSelected = Object.values(selected.customers).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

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
    const selectedObjects = getSelectedObjects();

    addMembersReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        id: dataForInternalHandler?.channelId || '',
        channelName: dataForInternalHandler?.channelName || '',
        groupMembers: {
          teamMembers: selectedObjects.teamMembers.map((member) => ({
            customerId: member.id,
            displayName: member.displayName,
            mobile: member.mobile,
            role: member.role,
          })),
          customers: selectedObjects.customers.map((member) => ({
            customerId: member.id,
            displayName: member.name,
            mobile: member.mobile,
            role: 'Customer',
          })),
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
    setSelected((prev) => ({ ...prev, customers: {} }));
  }, []);

  const clearPageSelection = () => {
    setSelected((prev) => ({
      ...prev,
      [currentVariant]: {
        ...prev[currentVariant],
        [pagination[currentVariant].pageNo]: [],
      },
    }));
  };

  const clearTeamMemberSelection = useCallback(() => {
    setSelected((prev) => ({ ...prev, teamMembers: {} }));
  }, []);

  const clearSelection = useCallback(() => {
    clearTeamMemberSelection();
    clearCustomerSelection();
  }, [clearCustomerSelection, clearTeamMemberSelection]);

  const getSelectedObjects = () => {
    const results: Record<listVariant, any[]> = {
      teamMembers: [],
      customers: [],
    };

    (Object.keys(selected) as listVariant[]).forEach((variant) => {
      const pages = selected[variant];

      Object.entries(pages).forEach(([page, ids]) => {
        const items = pageData[variant][Number(page)] || [];

        ids.forEach((id) => {
          const obj = items.find((x) => x.id === id);
          if (obj) results[variant].push({ ...obj, _variant: variant });
        });
      });
    });

    return results;
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const pageList: string[] =
        prev[currentVariant][pagination[currentVariant].pageNo] || [];

      const newList = pageList.includes(id)
        ? pageList.filter((x) => x !== id)
        : multiSelect
          ? [...pageList, id]
          : [id];

      return {
        ...prev,
        [currentVariant]: {
          ...prev[currentVariant],
          [pagination[currentVariant].pageNo]: newList,
        },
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
    if (addMembersRes.isSuccess) {
      fetchChannelDetails();
      clearSelection();
      closeDrawer();
    }
  }, [addMembersRes]);

  useEffect(() => {
    if (drawerOpen) {
      if (!groupTeamMembers || groupTeamMembers.length === 0) return;

      const validIds = new Set(groupTeamMembers.map((m) => m.id));

      setSelected((prev) => {
        const updated: Record<number, string[]> = {};
        Object.entries(prev.teamMembers).forEach(([page, ids]) => {
          const filtered = ids.filter((id) => validIds.has(id));
          updated[+page] = filtered;
        });

        return {
          ...prev,
          teamMembers: updated,
        };
      });
    }
  }, [drawerOpen, groupTeamMembers]);

  useEffect(() => {
    if (drawerOpen) {
      if (!groupCustomers || groupCustomers.length === 0) return;

      const validIds = new Set(groupCustomers.map((m) => m.id));

      setSelected((prev) => {
        const updated: Record<number, string[]> = {};
        Object.entries(prev.customers).forEach(([page, ids]) => {
          const filtered = ids.filter((id) => validIds.has(id));
          updated[+page] = filtered;
        });

        return {
          ...prev,
          customers: updated,
        };
      });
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
    currentSelected:
      selected[currentVariant][pagination[currentVariant].pageNo] || [],
    currentVariant,
    data:
      currentVariant === 'teamMembers'
        ? fetchTeamMembersRes?.data?.data || []
        : fetchCustomersRes?.data?.customers || [],
    getSelectedObjects,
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
