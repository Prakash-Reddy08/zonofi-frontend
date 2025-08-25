import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  ErrorVariants,
  TeamMember,
  dispatch,
  getAllSelectedItems,
  getSearchKey,
  getUserData,
  getWorkspaceId,
  showToast,
  updateAllSelectedItem,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../../constants';
import { Strings } from '../../locales';
import { uniqBy } from 'lodash';
import { usePagination } from '../../helpers';

export const useAssignMember = (inviteId: string) => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const userData = useAppSelector(getUserData);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [assignTeamMember, assignTeamMemberResponse] =
    useAssignTeamMemberOrCustomerMutation();
  const { config, nextPage, pageNo, paginate, stopPagination, resetPageNo } =
    usePagination();

  const [teamMemberData, setTeamMemberData] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    return () => {
      dispatch(updateAllSelectedItem({}));
    };
  }, []);

  useEffect(() => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      searchKey: searchedKey,
      page: pageNo,
      pageSize: 20,
      userType: ['TeamOwner', 'CFA', 'M'],
    })
      .unwrap()
      .finally(() => setLoading(false));
  }, [searchedKey, pageNo]);

  const parseData = useCallback(() => {
    const teamMemberData =
      fetchTeamMembersResponse?.data?.data?.filter(
        (item) => item.userType !== null && item.userId !== userData.id,
      ) || [];
    setTeamMemberData((prevData) => {
      const mergedData =
        pageNo === 1 ? teamMemberData : [...prevData, ...teamMemberData];
      if (fetchTeamMembersResponse?.data?.totalPages === pageNo)
        stopPagination();
      return uniqBy(mergedData, 'id');
    });
  }, [fetchTeamMembersResponse]);

  useEffect(() => {
    paginate(
      fetchTeamMembersResponse,
      fetchTeamMembersResponse?.data?.data ?? [],
      parseData,
    );
  }, [fetchTeamMembersResponse]);

  useEffect(() => {
    resetPageNo();
  }, [searchedKey]);

  const onListEndReached = () => {
    if (pageNo === fetchTeamMembersResponse.data?.totalPages) {
      stopPagination();
    } else {
      nextPage();
    }
  };

  const onItemPress = (item: TeamMember) => {
    dispatch(updateAllSelectedItem(item));
  };

  const onAssignTeamMember = () => {
    const newAssignedMember = allSelectedItems?.map((member) => member?.id);
    assignTeamMember({
      workspaceId: workspaceId,
      customerIds: [inviteId],
      teamMemberIds: newAssignedMember,
    });
  };

  useEffect(() => {
    if (assignTeamMemberResponse.isSuccess) {
      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.MEMEBER_ASSIGNED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          }),
        );
      }, 100);
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.THREAD_SCREEN,
        params: { refetch: true },
      });
    } else if (
      assignTeamMemberResponse?.data?.errors ||
      assignTeamMemberResponse.isError
    ) {
      const errorMessage = assignTeamMemberResponse?.error?.data?.message
        ?.message?.length
        ? assignTeamMemberResponse?.error?.data?.message?.message?.join('\n')
        : assignTeamMemberResponse?.error?.data?.message ||
          Strings.SOMETHING_WENT_WRONG;
      dispatch(
        showToast({
          canDisplay: true,
          message: errorMessage,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        }),
      );
    }
  }, [assignTeamMemberResponse, navigation]);

  return {
    teamMemberData,
    allSelectedItems,
    onItemPress,
    onAssignTeamMember,
    memberLoading: loading || fetchTeamMembersResponse?.isLoading,
    isLoading: assignTeamMemberResponse.isLoading,
    onListEndReached,
    totalTeamMembers: fetchTeamMembersResponse?.data?.totalRecords ?? 0,
    resetPageNo,
  };
};
