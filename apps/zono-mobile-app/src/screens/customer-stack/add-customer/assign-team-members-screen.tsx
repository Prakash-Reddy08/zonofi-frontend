import { BackHandler, FlatList, View } from 'react-native';
import {
  CustomerStackNavProps,
  TopHeader,
  colors,
  globalStyles,
  useGetHeaderText,
  Text,
  EmptyStateView,
  SVGS,
  Strings,
  CfaItemView,
  MODAL_TYPES,
  GradientButton,
  getMetricValue,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  TeamMember,
  dispatch,
  getAllSelectedItems,
  getSearchKey,
  getUserData,
  getWorkspaceId,
  hideToast,
  showToast,
  updateAllSelectedItem,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const AssignTeamMemberScreen: React.FC<
  CustomerStackNavProps<'AssignTeamMemberScreen'>
> = ({ navigation, route }) => {
  const { inviteId } = route?.params ?? {};
  const { subHeaderText } = useGetHeaderText();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const userData = useAppSelector(getUserData);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [assignTeamMember, assignTeamMemberResponse] =
    useAssignTeamMemberOrCustomerMutation();

  const [teamMemberData, setTeamMemeberData] = useState<TeamMember[]>([]);

  useEffect(() => {
    fetchTeamMembers({
      workspaceId: workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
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
        setTeamMemeberData(filteredData);
      } else {
        setTeamMemeberData(notTheAdminData);
      }
    }
  }, [fetchTeamMembersResponse, searchedKey]);

  const onGoBack = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
  };

  useEffect(() => {
    const backAction = () => {
      onGoBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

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
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.MEMEBER_ASSIGNED,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );

      setTimeout(() => {
        //@ts-ignore navigation to conversation screen
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
        });
        dispatch(hideToast());
      }, 2000);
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
      setTimeout(() => {
        dispatch(hideToast());
      }, 2000);
    }
  }, [assignTeamMemberResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Assign Team Members'}
        onGoBack={onGoBack}
        subHeaderText={subHeaderText}
      />

      <View style={[globalStyles.flex1, globalStyles.pH16, globalStyles.pT16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB16,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {`${getMetricValue(teamMemberData?.length)} TEAM MEMBERS`}
        </Text>

        <FlatList
          data={teamMemberData}
          renderItem={({ item, index }) => (
            <CfaItemView
              item={item}
              index={index}
              isLast={index === teamMemberData?.length - 1}
              type={MODAL_TYPES.SELECT_MEMBER}
              onItemPress={onItemPress}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[globalStyles.pB100]}
          ListEmptyComponent={() => (
            <EmptyStateView
              headerText={Strings.NO_TEAM_MEMBER}
              icon={<SVGS.NoProduct />}
            />
          )}
        />
      </View>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onAssignTeamMember}
          text={`Assign ${getMetricValue(allSelectedItems?.length)} Member${
            allSelectedItems?.length > 1 ? 's' : ''
          }`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={allSelectedItems?.length === 0}
          isLoading={assignTeamMemberResponse?.isLoading}
        />
      </View>
    </View>
  );
};
