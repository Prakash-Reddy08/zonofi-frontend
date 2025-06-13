import React, { useEffect, useState } from 'react';
import {
  useLazyGetGroupMembersQuery,
  useAddGroupMemberMutation,
  useDeleteGroupMembersMutation,
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SHARED_SVGS, useReactTableCell } from '@zonofi/shared';
import { customersConfig } from '../../configs/customers';

interface CreateGroupDrawerProps {
  selectedMember: {
    id: string;
    emojiId: string;
    name: string;
  };
  addGroupMemberResponse: any;
  deleteGroupMemberResponse: any;
}

export const useGroupCustomerList = (props: CreateGroupDrawerProps) => {
  const { selectedMember, addGroupMemberResponse, deleteGroupMemberResponse } =
    props;
  const [getGroupMembers, groupMembersRes] = useLazyGetGroupMembersQuery();
  const [addGroupMembers, addGroupMembersRes] = useAddGroupMemberMutation();
  const [deleteGroupMembers, deleteGroupMembersRes] =
    useDeleteGroupMembersMutation();
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.GROUPS_SCREEN)
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const fetchGroupMembers = (searchKey?: string) => {
    getGroupMembers({
      groupId: selectedMember?.id,
      sellerWorkspaceId: workspaceId,
      pageNo,
      pageSize,
      ...(searchKey && !_.isEmpty(searchKey) ? { searchKey } : {}),
    });
  };

  const onAddGroupMembers = (payload: {
    groupId: string;
    customerIds: string[];
  }) => {
    addGroupMembers({
      sellerWorkspaceId: workspaceId,
      groupId: payload?.groupId,
      body: {
        customerIds: payload?.customerIds,
      },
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
  };

  useEffect(() => {
    if (groupMembersRes?.isSuccess && groupMembersRes?.data) {
      setTotalCount(groupMembersRes?.data?.totalCount ?? 1);
      setStartRecord(groupMembersRes?.data?.startRecord ?? 1);
      setEndRecord(groupMembersRes?.data?.endRecord ?? 20);
    }
  }, [groupMembersRes]);

  useEffect(() => {
    fetchGroupMembers();
  }, [pageNo, pageSize, appliedSiftFilters, selectedMember]);

  useEffect(() => {
    if (
      addGroupMemberResponse?.isSuccess ||
      deleteGroupMemberResponse?.isSucces
    ) {
      fetchGroupMembers();
    }
  }, [addGroupMemberResponse, deleteGroupMemberResponse]);

  // useEffect(() => {
  //   if (deleteGroupMembersRes?.data && deleteGroupMembersRes?.isLoading) {
  //     fetchGroupMembers();
  //   }
  // }, [deleteGroupMembersRes]);

  useEffect(() => {
    if (deleteGroupMembersRes?.data && deleteGroupMembersRes?.isLoading) {
      fetchGroupMembers();
    }
  }, []);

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
        return SHARED_SVGS.UncheckedBox;
      }
      if (
        groupMembersRes?.data?.customerGroupMembers?.map((y) => y?.id)
          ?.length === selectedIds.length
      ) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      if (
        groupMembersRes?.data?.customerGroupMembers
          ?.map((y) => y?.id)
          ?.every((z) => selectedIds?.includes(z))
      ) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
          groupMembersRes?.data?.customerGroupMembers?.map((y) => y?.id) ?? []
        );
      }
    },
  };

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
    onAddGroupMembers,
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
  };
};
