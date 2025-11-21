import {
  getPaginationKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';

interface useAddMemberToGroupDrawerProps {
  groupTeamMembers: any[];
  resetDrawerState: boolean;
}

export const useAddMemberToGroupDrawer = ({
  groupTeamMembers,
  resetDrawerState,
}: useAddMemberToGroupDrawerProps) => {
  const pagination = useAppSelector(getPaginationKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(pagination);
  const [recordRange, setRecordRange] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [selected, setSelected] = useState<Record<number, string[]>>({});
  const [pageData, setPageData] = useState<Record<number, any[]>>({});

  const [fetchTeamMembersReq, fetchTeamMembersRes] =
    useLazyGetChannelMembersSentInviteQuery();

  const totalSelected = Object.values(selected).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

  const fetchTeamMembersCall = useCallback(() => {
    fetchTeamMembersReq({
      sellerWorkspaceId: workspaceId,
      page: pageNo,
      pageSize: pageSize,
    });
  }, [fetchTeamMembersReq, pageNo, pageSize, workspaceId]);

  const clearAllInPage = () => {
    setSelected((prev) => ({
      ...prev,
      [pageNo]: [],
    }));
  };

  const clearSelection = () => {
    setSelected({});
  };

  const getSelectedObjects = () => {
    const results: any[] = [];

    Object.entries(selected).forEach(([page, ids]) => {
      const items = pageData[Number(page)] || [];

      ids.forEach((id) => {
        const obj = items.find((x) => x.id === id);
        if (obj) results.push(obj);
      });
    });

    return results;
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const pageList = prev[pageNo] || [];

      const newList = pageList.includes(id)
        ? pageList.filter((x) => x !== id)
        : [...pageList, id];

      return { ...prev, [pageNo]: newList };
    });
  };

  useEffect(() => {
    fetchTeamMembersCall();
  }, [fetchTeamMembersCall]);

  useEffect(() => {
    if (fetchTeamMembersRes?.isSuccess && fetchTeamMembersRes?.data) {
      const data = fetchTeamMembersRes?.data;
      const newPageData = fetchTeamMembersRes.data.data;

      setPageData((prev) => ({
        ...prev,
        [data?.page]: newPageData,
      }));

      setRecordRange({
        startRecord: data?.startRecord,
        endRecord: data?.endRecord,
        totalRecords: data?.totalRecords,
      });
    }
  }, [fetchTeamMembersRes]);

  useEffect(() => {
    if (!groupTeamMembers || groupTeamMembers.length === 0) return;

    const validIds = new Set(groupTeamMembers.map((m) => m.id));

    setSelected((prev) => {
      const updated: Record<number, string[]> = {};

      Object.entries(prev).forEach(([page, ids]) => {
        const filtered = ids.filter((id) => validIds.has(id));
        updated[+page] = filtered;
      });

      return updated;
    });
  }, [groupTeamMembers]);

  useEffect(() => {
    if (resetDrawerState) {
      setSelected({});
      setPageNo(1);
      setPageSize(pagination);
    }
  }, [resetDrawerState, pagination]);

  return {
    clearAllInPage,
    clearSelection,
    currentSelected: selected[pageNo] || [],
    data: fetchTeamMembersRes?.data?.data || [],
    getSelectedObjects,
    lastPage: fetchTeamMembersRes?.data?.totalPages,
    pageNo,
    pageSize,
    recordRange,
    setPageNo,
    setPageSize,
    setSelected,
    toggleSelect,
    totalSelected,
  };
};
