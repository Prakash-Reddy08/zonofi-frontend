import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  Text,
} from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../../locales';
import { ModalHeaderWithClose } from './modal-header-with-close';
import {
  dispatch,
  ErrorVariants,
  getAssignedMembers,
  getSearchKey,
  getWorkspaceId,
  showToast,
  TeamMember,
  updateAlreadyAssignedMembers,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useRemoveAssigneeMutation,
  UserType,
  useUpdateAssigneeMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { TeamMemberCard } from './team-member-card';
import { CampaignCustomerLoader } from '../../../../campaign-stack';
import { ACTUAL_WIDTH } from '../../../../constants';

interface AssignTeamMembersModalProps {
  id: string;
  name: string;
  onClose?: () => void;
}

export const AssignTeamMembersModal = forwardRef(
  (props: AssignTeamMembersModalProps, ref: Ref<BottomSheetModal>) => {
    const { id, name, onClose } = props;
    const workspaceId = useAppSelector(getWorkspaceId);
    const searchKey = useAppSelector(getSearchKey);
    const alreadyAssignedMembers = useAppSelector(getAssignedMembers);
    const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

    const [fetchTeamMembers, fetchTeamMembersResponse] =
      useLazyGetChannelMembersSentInviteQuery();
    const [updateAssigneeApi, updateAssigneeApiResponse] =
      useUpdateAssigneeMutation();
    const [removeAssigneeApi, removeAssigneeApiResponse] =
      useRemoveAssigneeMutation();

    const [assignTeamMembersData, setAssignTeamMembersData] = useState<
      TeamMember[]
    >([]);
    const [loadingMemberId, setLoadingMemberId] = useState<string | null>(null);

    useEffect(() => {
      if (id) {
        fetchTeamMembers({
          sellerWorkspaceId: workspaceId,
          page: pageNo,
          pageSize: 20,
          includeInactive: true,
          includePendingInvites: true,
          includeTeamCustomersMapping: false,
          userType: [UserType.CFA, UserType.MEMBER_S, UserType.OWNER],
          ...(searchKey ? { searchKey } : {}),
        });
      }
    }, [id, searchKey, pageNo]);

    useEffect(() => {
      if (
        !config.loading &&
        fetchTeamMembersResponse.isSuccess &&
        fetchTeamMembersResponse.data?.data
      ) {
        const teamMembers = fetchTeamMembersResponse.data.data;

        setAssignTeamMembersData((prev) => {
          const merged = pageNo === 1 ? teamMembers : [...prev, ...teamMembers];
          return uniqBy(merged, 'id');
        });
      }
    }, [fetchTeamMembersResponse, pageNo, config]);

    const { assignedMembers, suggestedMembers } = useMemo(() => {
      const assigned: TeamMember[] = [];
      const suggested: TeamMember[] = [];

      assignTeamMembersData?.forEach((member) => {
        if (alreadyAssignedMembers.some((a) => a.teamMemberId === member.id)) {
          assigned.push(member);
        } else {
          suggested.push(member);
        }
      });

      return { assignedMembers: assigned, suggestedMembers: suggested };
    }, [assignTeamMembersData, alreadyAssignedMembers]);

    useEffect(() => {
      paginate(
        fetchTeamMembersResponse,
        fetchTeamMembersResponse?.data?.data,
        () => {}
      );
    }, [fetchTeamMembersResponse]);

    const handleClose = () => {
      resetPageNo();
      setAssignTeamMembersData([]);
      dispatch(updateAlreadyAssignedMembers([]));
      setLoadingMemberId(null);
      onClose?.();
    };

    useEffect(() => {
      resetPageNo();
      setAssignTeamMembersData([]);
    }, [searchKey]);

    const handleEndReached = () => {
      if (
        !isEmpty(fetchTeamMembersResponse?.data?.data) &&
        !config.paginatedLoading
      ) {
        nextPage();
      }
    };

    const onTeamMemberPress = (item: TeamMember) => {
      setLoadingMemberId(item.id);
      updateAssigneeApi({
        conversationId: id,
        sellerWorkspaceId: workspaceId,
        teamMemberId: item?.id,
      });
    };

    useEffect(() => {
      if (
        updateAssigneeApiResponse.isSuccess &&
        updateAssigneeApiResponse.data?.data
      ) {
        dispatch(
          updateCurrentConversation(updateAssigneeApiResponse.data?.data)
        );
        handleClose();
        setTimeout(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: updateAssigneeApiResponse.data?.message,
              responseStatus: 'Success',
              type: ErrorVariants.SUCCESS,
            })
          );
        }, 100);
      }
      if (updateAssigneeApiResponse.isError) {
        setLoadingMemberId(null);
      }
    }, [updateAssigneeApiResponse]);

    const onRemovePress = (item: TeamMember) => {
      setLoadingMemberId(item.id);
      removeAssigneeApi({
        conversationId: id,
        sellerWorkspaceId: workspaceId,
        teamMemberId: item?.id,
      });
    };

    useEffect(() => {
      if (
        removeAssigneeApiResponse.isSuccess &&
        removeAssigneeApiResponse.data?.data
      ) {
        dispatch(
          updateCurrentConversation(removeAssigneeApiResponse.data?.data)
        );
        handleClose();
        setTimeout(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: removeAssigneeApiResponse.data?.message,
              responseStatus: 'Success',
              type: ErrorVariants.SUCCESS,
            })
          );
        }, 100);
      }
      if (removeAssigneeApiResponse.isError) {
        setLoadingMemberId(null);
      }
    }, [removeAssigneeApiResponse]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['96%']}
        enablePanDownToClose={false}
        enableDynamicSizing={false}
        onBackdropPress={handleClose}
        handleComponent={null}
        onDismiss={handleClose}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pV20,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          {/* Header */}
          <ModalHeaderWithClose
            title={Strings.ASSIGN_TEAM_MEMBER_LOWER}
            subTitle={name}
            handleClose={handleClose}
          />

          {/* Search */}
          <AnimatedSearchBar
            placeholder={Strings.SEARCH}
            showSearchIcon
            iconColor={colors['lightTheme'].dimGray}
            placeholderTextColor={colors['lightTheme'].dimGray}
            placeHolderStyle={[
              globalStyles.ttHovesRegular16,
              globalStyles.height40,
            ]}
            ICON_SIZE={18}
            autoFocus={false}
            searchParentViewStyle={{
              ...globalStyles.pH0,
              ...globalStyles.pB16,
            }}
            searchContainerStyle={{
              ...globalStyles.borderWidth1,
              borderColor: colors['lightTheme'].mistGray,
              backgroundColor: colors['lightTheme'].white,
            }}
            hideVerticalSpace
            hideCancel
          />

          <View style={[globalStyles.gap20, globalStyles.flex1]}>
            {/* Assigned */}
            <View style={[globalStyles.gap8]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  globalStyles.mL16,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {Strings.ASSIGNED}
              </Text>

              {assignedMembers?.length > 0 ? (
                <View
                  style={[
                    globalStyles.borderRd12,
                    {
                      backgroundColor: colors['lightTheme'].white,
                      maxHeight: ACTUAL_WIDTH * 0.5,
                    },
                  ]}
                >
                  {pageNo === 1 && config.loading ? (
                    <CampaignCustomerLoader
                      length={3}
                      containerStyle={{ ...globalStyles.borderRdTop12 }}
                    />
                  ) : (
                    <BottomSheetFlatList
                      data={assignedMembers}
                      keyExtractor={(item) => item.id}
                      renderItem={({ item, index }) => (
                        <TeamMemberCard
                          key={item.id}
                          item={item}
                          isDisable
                          isNotLast={index !== assignedMembers.length - 1}
                          showRemove
                          onRemovePress={onRemovePress}
                          removeLoading={loadingMemberId === item?.id}
                        />
                      )}
                      contentContainerStyle={[
                        assignedMembers.length > 3 ? globalStyles.pB26 : null,
                      ]}
                      style={[globalStyles.pT16, globalStyles.pB12]}
                    />
                  )}
                </View>
              ) : (
                <View
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pV12,
                    globalStyles.pL12,
                    globalStyles.pR16,
                    globalStyles.borderRd12,
                    { backgroundColor: colors['lightTheme'].white },
                  ]}
                >
                  <View
                    style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}
                  >
                    <SVGS.UserGrayFrame />
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold16,
                        { color: colors['lightTheme'].ironGray },
                      ]}
                    >
                      {Strings.NONE_SELECTED}
                    </Text>
                  </View>

                  <Icon
                    type={'ionicon'}
                    name={'checkmark-circle'}
                    color={colors['lightTheme'].checkGreen}
                    size={22}
                  />
                </View>
              )}
            </View>

            {/* Suggested */}
            <View style={[globalStyles.gap8, globalStyles.flex1]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  globalStyles.mL16,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {Strings.SUGGESTED}
              </Text>

              <View
                style={[
                  { backgroundColor: colors['lightTheme'].white },
                  globalStyles.borderRd12,
                  globalStyles.flex1,
                ]}
              >
                {pageNo === 1 && config.loading ? (
                  <CampaignCustomerLoader
                    length={7}
                    containerStyle={{ ...globalStyles.borderRdTop12 }}
                  />
                ) : (
                  <BottomSheetFlatList
                    data={suggestedMembers}
                    keyExtractor={(item) => item?.id}
                    renderItem={({ item, index }) => (
                      <TeamMemberCard
                        item={item}
                        onPress={onTeamMemberPress}
                        isNotLast={index !== suggestedMembers.length - 1}
                        isLoading={loadingMemberId === item?.id}
                      />
                    )}
                    onEndReachedThreshold={0.1}
                    onEndReached={handleEndReached}
                    contentContainerStyle={[globalStyles.pB60]}
                    style={[
                      globalStyles.pR10,
                      globalStyles.pL4,
                      globalStyles.pT16,
                    ]}
                    ListFooterComponent={
                      config.paginatedLoading ? (
                        <ActivityIndicator
                          color={colors['lightTheme'].jetBlack}
                          size={'small'}
                          style={[globalStyles.mT10]}
                        />
                      ) : null
                    }
                    keyboardShouldPersistTaps={'handled'}
                  />
                )}
              </View>
            </View>
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
