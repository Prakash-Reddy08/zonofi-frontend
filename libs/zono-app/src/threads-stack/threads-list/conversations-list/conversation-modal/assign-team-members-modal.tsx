import { forwardRef, Ref, useEffect, useState } from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  Divider,
  Text,
} from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import { ACTUAL_WIDTH } from '../../../../constants';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../../locales';
import { ModalHeaderWithClose } from './modal-header-with-close';
import {
  getSearchKey,
  getWorkspaceId,
  TeamMember,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  UserType,
  useUpdateAssigneeMutation,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../../helpers';
import { isEmpty, uniqBy } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { TeamMemberCard } from './team-member-card';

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

    const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

    const [fetchTeamMembers, fetchTeamMembersResponse] =
      useLazyGetChannelMembersSentInviteQuery();
    const [updateAssigneeApi, updateAssigneeApiResponse] =
      useUpdateAssigneeMutation();

    const [assignMembersData, setAssignMembersData] = useState<TeamMember[]>(
      [],
    );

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

        setAssignMembersData((prev) => {
          const merged = pageNo === 1 ? teamMembers : [...prev, ...teamMembers];
          return uniqBy(merged, 'id');
        });
      }
    }, [fetchTeamMembersResponse, pageNo, config]);

    useEffect(() => {
      paginate(
        fetchTeamMembersResponse,
        fetchTeamMembersResponse?.data?.data,
        () => {},
      );
    }, [fetchTeamMembersResponse]);

    const handleClose = () => {
      resetPageNo();
      setAssignMembersData([]);
      onClose?.();
    };

    useEffect(() => {
      resetPageNo();
      setAssignMembersData([]);
    }, [searchKey]);

    const handleEndReached = () => {
      if (
        !isEmpty(fetchTeamMembersResponse?.data?.data) &&
        !config.paginatedLoading
      ) {
        nextPage();
      }
    };

    const onTeamMemberPress = (item: TeamMember) => {};

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['90%']}
        enablePanDownToClose={false}
        enableDynamicSizing={false}
        onBackdropPress={handleClose}
        handleComponent={null}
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
            title={Strings.ASSIGN_MEMBERS}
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
                {'ASSIGNED'}
              </Text>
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
                    {'None Selected'}
                  </Text>
                </View>

                <Icon
                  type={'ionicon'}
                  name={'checkmark-circle'}
                  color={colors['lightTheme'].checkGreen}
                  size={22}
                />
              </View>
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
                {'SUGGESTED'}
              </Text>

              <View
                style={[
                  { backgroundColor: colors['lightTheme'].white },
                  globalStyles.borderRd12,
                  globalStyles.flex1,
                ]}
              >
                <BottomSheetFlatList
                  data={assignMembersData}
                  keyExtractor={(item) => item?.id}
                  renderItem={({ item }: { item: TeamMember }) => (
                    <TeamMemberCard item={item} onPress={onTeamMemberPress} />
                  )}
                  onEndReachedThreshold={0.1}
                  onEndReached={handleEndReached}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={[globalStyles.pB80]}
                  style={[
                    globalStyles.pR10,
                    globalStyles.pL4,
                    globalStyles.pT16,
                  ]}
                  ItemSeparatorComponent={() => (
                    <Divider
                      style={[
                        globalStyles.alignSelfFlexEnd,
                        globalStyles.mV12,
                        {
                          backgroundColor: colors['lightTheme'].snowColor,
                          width: ACTUAL_WIDTH * 0.74,
                        },
                      ]}
                    />
                  )}
                  ListFooterComponent={
                    config.paginatedLoading ? (
                      <ActivityIndicator
                        color={colors['lightTheme'].jetBlack}
                        size={'small'}
                        style={[globalStyles.mT10]}
                      />
                    ) : null
                  }
                />
              </View>
            </View>
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  },
);
