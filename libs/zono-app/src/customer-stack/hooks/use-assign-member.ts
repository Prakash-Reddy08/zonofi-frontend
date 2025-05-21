import { useEffect, useState } from 'react';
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

  const [teamMemberData, setTeamMemberData] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    return () => {
      dispatch(updateAllSelectedItem({}));
    };
  }, []);

  useEffect(() => {
    fetchTeamMembers({
      workspaceId: workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    })
      .unwrap()
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (fetchTeamMembersResponse.isSuccess && fetchTeamMembersResponse.data) {
      const teamMemberData = fetchTeamMembersResponse.data;
      const notTheAdminData = teamMemberData?.filter(
        (item) => item.userType !== null && item.userId !== userData.id
      );

      if (searchedKey?.length > 2) {
        const filteredData = notTheAdminData?.filter((teamMember) => {
          return (
            teamMember?.name
              ?.toLowerCase()
              ?.includes(searchedKey?.toLowerCase()) ||
            teamMember?.mobile?.includes(searchedKey) ||
            teamMember?.userType
              ?.toLowerCase()
              ?.includes(searchedKey?.toLowerCase())
          );
        });
        setTeamMemberData(filteredData);
      } else {
        setTeamMemberData(notTheAdminData);
      }
    }
  }, [fetchTeamMembersResponse, searchedKey]);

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
          })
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
        })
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
  };
};
