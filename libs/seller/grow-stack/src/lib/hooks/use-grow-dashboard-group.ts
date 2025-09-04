import {
  CustomerGroupMember,
  getWorkspaceId,
  useAppSelector,
  useLazyGetGroupMembersQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

interface UseGrowDashboardGroupProps {
  id: string;
}
export const useGrowDashboardGroup = ({ id }: UseGrowDashboardGroupProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getGroupMembersAPI, getGroupMembersAPIResponse] =
    useLazyGetGroupMembersQuery();
  const [groupMembersData, setGroupMembersData] = useState<
    CustomerGroupMember[]
  >([]);
  const [pageNo, setPageNo] = useState(1);
  useEffect(() => {
    getGroupMembersAPI({
      groupId: id,
      pageNo: 1,
      pageSize: 20,
      sellerWorkspaceId: workspaceId,
      isConversation: true,
    });
  }, [id]);

  useEffect(() => {
    if (
      !getGroupMembersAPIResponse?.isFetching &&
      getGroupMembersAPIResponse?.data
    ) {
      setGroupMembersData(
        getGroupMembersAPIResponse?.data?.customerGroupMembers || []
      );
    }
  }, [getGroupMembersAPIResponse]);
  return {
    groupMembersData,
    getGroupMembersAPIResponse,
  };
};
