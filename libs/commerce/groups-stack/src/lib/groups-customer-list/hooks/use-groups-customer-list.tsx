import React, { useEffect, useState } from 'react';
import {
  useLazyGetGroupMembersQuery,
  useDeleteGroupMembersMutation,
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
  dispatch,
  updateActionToastData,
  MultiToastType,
  getAppliedFilters,
  clearAppliedFilter,
  useMoveGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SHARED_SVGS } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersConfig } from '../../configs/customers';

interface CreateGroupDrawerProps {
  selectedMember: {
    id: string;
    emojiId: string;
    name: string;
  };
  addGroupMemberResponse: any;
  fetchAllGroups: any;
  selectedGroupId: string;
}

export const useGroupCustomerList = (props: CreateGroupDrawerProps) => {
  const {
    selectedMember,
    addGroupMemberResponse,
    fetchAllGroups,
    selectedGroupId,
  } = props;
  const [getGroupMembers, groupMembersRes] = useLazyGetGroupMembersQuery();
  const [moveGroupMembers, moveGroupMembersResponse] =
    useMoveGroupMembersMutation();

  const [deleteGroupMembers, deleteGroupMembersRes] =
    useDeleteGroupMembersMutation();
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const appliedSiftFilters = useAppSelector(getAppliedFilters);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [toGroupId, setToGroupId] = useState('');

  const fetchGroupMembers = (searchKey?: string) => {
    if (!selectedMember?.id) return;

    const cfaIds =
      appliedSiftFilters?.listInputItem?.['CFAs']
        ?.filter((x) => x?.selected)
        ?.map((x) => x?.id) || [];
    const divisionIds =
      appliedSiftFilters?.listInputItem?.['Divisions']
        ?.filter((x) => x?.selected)
        ?.map((x) => x?.id) || [];
    getGroupMembers({
      groupId: selectedMember?.id,
      sellerWorkspaceId: workspaceId,
      pageNo: searchKey ? 1 : pageNo,
      pageSize,
      cfaIds,
      divisionIds,
      ...(searchKey && !_.isEmpty(searchKey) ? { searchKey } : {}),
    });
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onDeleteGroupMembers = (payload: {
    groupId: string;
    customerIds: string[];
  }) => {
    deleteGroupMembers({
      groupId: payload?.groupId,
      sellerWorkspaceId: workspaceId,
      body: {
        customerIds: payload?.customerIds,
      },
    });
    fetchAllGroups();
  };

  useEffect(() => {
    if (groupMembersRes?.isSuccess && groupMembersRes?.data) {
      setTotalCount(groupMembersRes?.data?.totalCount ?? 1);
      setStartRecord(groupMembersRes?.data?.startRecord ?? 1);
      setEndRecord(groupMembersRes?.data?.endRecord ?? 20);
    }
  }, [groupMembersRes]);
  useEffect(() => {
    setSelectedIds([]);
    setPageNo(1);
    dispatch(clearAppliedFilter());
  }, [selectedMember]);
  useEffect(() => {
    setPageNo(1);
  }, [appliedSiftFilters]);

  useEffect(() => {
    fetchGroupMembers();
  }, [pageNo, pageSize, appliedSiftFilters, selectedMember]);

  useEffect(() => {
    if (addGroupMemberResponse?.isSuccess) {
      fetchGroupMembers();
    }
  }, [addGroupMemberResponse]);

  useEffect(() => {
    if (deleteGroupMembersRes?.isSuccess && deleteGroupMembersRes?.data) {
      const count =
        deleteGroupMembersRes?.originalArgs?.body?.customerIds?.length;
      fetchGroupMembers();
      setSelectedIds([]);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${
            count === 1 ? 'customer' : `${count} customers`
          } removed successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (deleteGroupMembersRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to remove customer`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [deleteGroupMembersRes]);

  const groupMembersData = {
    data: groupMembersRes?.data?.customerGroupMembers ?? [],
    isSucess: groupMembersRes?.isSuccess,
    isLoading: groupMembersRes?.isLoading || groupMembersRes?.isFetching,
    isError: groupMembersRes?.isError,
  };

  const handleKeyEnter = () => {
    if (searchText && searchText?.length > 0) {
      fetchGroupMembers(searchText);
    }
  };

  const onClearSearch = () => {
    fetchGroupMembers();
  };

  const checkboxData = {
    checkboxIcon: (() => {
      if (!selectedIds?.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      const currentPageIds =
        groupMembersRes?.data?.customerGroupMembers?.map(
          (item) => item.customerId
        ) || [];

      const currentPageSelectedCount = currentPageIds.filter((id) =>
        selectedIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds =
        groupMembersRes?.data?.customerGroupMembers?.map(
          (item) => item.customerId
        ) ||
        [] ||
        [];

      if (currentPageIds?.every((id) => selectedIds?.includes(id))) {
        const newSelectedIds = selectedIds?.filter(
          (id) => !currentPageIds?.includes(id)
        );
        setSelectedIds(newSelectedIds);
      } else {
        const newSelectedIds = [...(selectedIds ?? []), ...currentPageIds];
        setSelectedIds(newSelectedIds);
      }
    },
  };

  const onMoveGroupMembers = (payload: {
    toGroupId: string;
    customerIds: string[];
  }) => {
    moveGroupMembers({
      sellerWorkspaceId: workspaceId,
      body: {
        fromGroupId: selectedGroupId,
        toGroupId: payload?.toGroupId,
        customerIds: payload?.customerIds,
      },
    });
  };

  useEffect(() => {
    if (moveGroupMembersResponse?.isSuccess && moveGroupMembersResponse?.data) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `${
            selectedIds?.length === 1
              ? 'customer'
              : `${selectedIds?.length} customers`
          } moved successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
      setSelectedIds([]);
      fetchGroupMembers();
      fetchAllGroups();
    } else if (moveGroupMembersResponse?.isError) {
      setSelectedIds([]);
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to move customers`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [moveGroupMembersResponse]);

  const columns = useReactTableCell(
    customersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  return {
    onDeleteGroupMembers,
    groupMembersData,
    totalCount,
    startRecord,
    endRecord,
    onSelectPage,
    handleKeyEnter,
    onClearSearch,
    columns,
    selectedIds,
    setSelectedIds,
    setPageNo,
    pageNo,
    pageSize,
    isSearchEntered: searchText && searchText?.length > 0,
    onMoveGroupMembers,
    toGroupId,
    setToGroupId,
  };
};
