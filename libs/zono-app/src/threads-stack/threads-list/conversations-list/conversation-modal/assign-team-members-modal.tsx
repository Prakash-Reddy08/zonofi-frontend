import { forwardRef, Ref, useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  AnimatedSearchBar,
  Avatar,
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
import { isEmpty } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';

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
    const [updateAssignee, updateAssigneeResponse] =
      useUpdateAssigneeMutation();

    const [assignMembersData, setAssignMembersData] = useState<TeamMember[]>(
      [],
    );

    useEffect(() => {
      if (
        fetchTeamMembersResponse.isSuccess &&
        fetchTeamMembersResponse.data?.data
      ) {
        const teamMembers = fetchTeamMembersResponse.data?.data;

        setAssignMembersData((prev) => {
          const merged = pageNo === 1 ? teamMembers : [...prev, ...teamMembers];
          const unique = Array.from(
            new Map(merged.map((item) => [item.id, item])).values(),
          );
          return unique;
        });
      }
    }, [fetchTeamMembersResponse]);

    const handleClose = () => {
      resetPageNo();
      onClose?.();
    };

    useEffect(() => {
      resetPageNo();
    }, [searchKey]);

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
      paginate(
        fetchTeamMembersResponse,
        fetchTeamMembersResponse?.data?.data,
        () => {},
      );
    }, [fetchTeamMembersResponse]);

    const handleEndReached = () => {
      if (!isEmpty(fetchTeamMembersResponse?.data?.data)) {
        nextPage();
      }
    };

    const TeamMemberCard = ({ item }: { item: TeamMember }) => {
      const { name, userType, mobile, teamMemberRole } = item;

      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={[globalStyles.flexRowAlCenter]}
          onPress={() => {}}
        >
          <Avatar size={40} title={name} />
          <View style={[globalStyles.gap2]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].ironGray },
              ]}
            >
              {name}
            </Text>

            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].dimGray },
              ]}
            >{`+91 ${mobile?.slice(3)} ${Strings.DOT_SEPERATOR_M} ${
              userType === null
                ? 'Team Owner'
                : userType === UserType.MEMBER_S
                  ? 'Member'
                  : userType
            } ${Strings.DOT_SEPERATOR_M} ${teamMemberRole?.[0]?.title}`}</Text>
          </View>
        </TouchableOpacity>
      );
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['90%']}
        enablePanDownToClose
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
          <ModalHeaderWithClose
            title={Strings.ASSIGN_MEMBERS}
            subTitle={name}
            handleClose={handleClose}
          />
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

          <View style={[globalStyles.gap20]}>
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

            <View style={[globalStyles.gap8]}>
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
                ]}
              >
                <FlatList
                  data={assignMembersData}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item) => item?.id}
                  renderItem={({ item }: { item: TeamMember }) => (
                    <TeamMemberCard item={item} />
                  )}
                  onEndReachedThreshold={0.1}
                  onEndReached={handleEndReached}
                  contentContainerStyle={[
                    globalStyles.pR10,
                    globalStyles.pL4,
                    globalStyles.mV16,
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
                    pageNo !== 1 && config.paginatedLoading ? (
                      <ActivityIndicator
                        color={colors['lightTheme'].jetBlack}
                        size={'small'}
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
