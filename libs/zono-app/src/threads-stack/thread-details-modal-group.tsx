import React, { Ref, forwardRef } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadDetailsModalRef } from '../types';
import { MemberBottomSheetModal } from './member-bottom-modal';
import {
  ChannelCustomer,
  ChannelDetails,
  ChannelTeamMember,
  RemoveThreadAction,
  dispatch,
  getAllSelectedMemberItems,
  getLeaveType,
  getModalNumber,
  updateAllSelectedMemberItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { hasValue } from '../helpers';
import {
  EmptyStateView,
  ListShimmerLoader,
  ModalWrapper,
  Text,
  ThreadMemberItem,
  ThreadMemberList,
} from '../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { View, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { RemoveThreadBottomSheet } from './remove-thread-modal';
import { ThreadDetailSection } from './thread-detail-section';
import { SVGS } from '../assets';
import { Strings } from '../locales';
import { isIos } from '@zonofi/common';

interface ThreadDetailsModalGroupProps {
  memberSelected: ChannelTeamMember | undefined;
  customerSelected: ChannelCustomer | undefined;
  onRightPress: () => void;
  dataloading: boolean;
  membersList: Array<any>;
  onItemPress: (id: string) => void;
  resetSelectedData?: () => void;
  channel: ChannelDetails;
  removeFromThreadPress: () => void;
  customerMemberDetails: Array<any>;
  customerMemberActions: Array<any>;
  removeLoading?: boolean;
  rightLoader?: boolean;
}

export const ThreadDetailsModalGroup = forwardRef(
  (props: ThreadDetailsModalGroupProps, ref: Ref<ThreadDetailsModalRef>) => {
    const {
      memberSelected,
      customerSelected,
      onRightPress,
      dataloading,
      membersList,
      onItemPress,
      resetSelectedData,
      channel,
      removeFromThreadPress,
      customerMemberDetails,
      customerMemberActions,
      removeLoading,
      rightLoader,
    } = props;
    const customerMemberRef = React.useRef<BottomSheetModal>(null);
    const addmemberModalRef = React.useRef<BottomSheetModal>(null);

    React.useImperativeHandle(ref, () => ({
      customerMemberModal: () => customerMemberRef?.current?.present(),
      addmemberModalModal: () => addmemberModalRef?.current?.present(),
      customerMemberModalClose: () => customerMemberRef?.current?.close(),
      addmemberModalModalClose: () => addmemberModalRef?.current?.close(),
    }));

    const [searchText, setSearchText] = React.useState('');

    const selectedMmeberIds = useAppSelector(getAllSelectedMemberItems);
    const leaveType = useAppSelector(getLeaveType);
    const modalNum = useAppSelector(getModalNumber);

    const onBackdropPress = React.useCallback(() => {
      resetSelectedData?.();
      customerMemberRef.current?.close();
      addmemberModalRef.current?.close();
    }, []);

    // ----- Mmember/Admin info and functionality modal with role change options -----
    const CustomerMembernNameView = () => {
      return (
        <View>
          <View style={[globalStyles.flexRow, globalStyles.mB10]}>
            <TouchableOpacity onPress={onBackdropPress}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>

            <View style={globalStyles.centerItem}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {Strings.MEMBER}
              </Text>
            </View>
          </View>
          <ThreadDetailSection items={customerMemberDetails} />
          <ThreadDetailSection items={customerMemberActions} />
          <View style={[globalStyles.pB20]} />
        </View>
      );
    };

    const LeaveRemoveThread = () => {
      return (
        <Text
          style={[
            globalStyles.ttHovesRegular16,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {leaveType === RemoveThreadAction.MAIN
            ? `${Strings.ARE_YOU_SURE} `
            : `${Strings.REMOVE} `}
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {leaveType === RemoveThreadAction.MAIN
              ? `${hasValue(channel?.channelName) ? channel?.channelName : ''} `
              : hasValue(customerSelected)
                ? `${customerSelected?.companyName} (${Strings.CUSTOMER})`
                : `${memberSelected?.employeeName} (${Strings.MEMBER})`}
          </Text>
          {leaveType === RemoveThreadAction.MAIN ? (
            `${Strings.THREAD}? ${Strings.ACTION_UNDONE}`
          ) : (
            <>
              {` ${Strings.FROM} `}
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >{`${channel?.channelName}`}</Text>
              {` ${Strings.THREAD}?`}
            </>
          )}
        </Text>
      );
    };

    // ----- Remove modal with functionality -----
    const RemoveFromThreadBottomModal = () => {
      return (
        <RemoveThreadBottomSheet
          title={
            leaveType === RemoveThreadAction.MAIN
              ? Strings.LEAVE_THREAD
              : Strings.REMOVE_THREAD
          }
          isloading={removeLoading}
          leftButtonText={Strings.CANCEL}
          onLeftButtonPress={() => {
            resetSelectedData?.();
            customerMemberRef.current?.close();
          }}
          rightButtonText={
            leaveType === RemoveThreadAction.MAIN
              ? Strings.LEAVE
              : Strings.REMOVE
          }
          onRightButtonPress={removeFromThreadPress}
          content={<LeaveRemoveThread />}
        />
      );
    };

    const handleSearchChange = (text: React.SetStateAction<string>) => {
      setSearchText(text);
    };

    const filteredList: { title: string; data: ThreadMemberItem[] }[] =
      React.useMemo(() => {
        const filteredMembers = !searchText
          ? membersList.filter((member) =>
              member?.name?.toLowerCase()?.includes(searchText?.toLowerCase()),
            )
          : membersList;

        return [
          {
            title: Strings.TEAM_MEMBERS,
            data: filteredMembers?.map(({ id, name }, index) => ({
              id: id,
              name: name || '-',
              isFirst: index === 0,
              isLast: index === filteredMembers?.length - 1,
            })),
          },
        ];
      }, [membersList, searchText]);

    return (
      <>
        <MemberBottomSheetModal
          ref={customerMemberRef}
          onBackdropPress={onBackdropPress}
          content={
            modalNum === 1 ? (
              <CustomerMembernNameView />
            ) : (
              <RemoveFromThreadBottomModal />
            )
          }
          containerStyle={{
            ...(isIos() ? globalStyles.pB20 : {}),
          }}
        />

        <ModalWrapper
          ref={addmemberModalRef}
          title={Strings.ADD_MEMBERS}
          leftText={Strings.CLOSE}
          rightText={Strings.ADD}
          onLeftPress={() => {
            setSearchText('');
            dispatch(updateAllSelectedMemberItem(''));
            addmemberModalRef.current?.close();
          }}
          loading={rightLoader}
          onSearchChangeText={(text: string) => handleSearchChange(text)}
          onBackdropPress={onBackdropPress}
          onRightPress={() => {
            onRightPress();
            setSearchText('');
          }}
          requireSearchBar
          onCrossIconPress={() => setSearchText('')}
          content={
            dataloading ? (
              <ListShimmerLoader
                paddingTop={10}
                height={ACTUAL_HEIGHT * 0.09}
                width={ACTUAL_WIDTH * 0.9}
              />
            ) : filteredList?.[0]?.data?.length > 0 ? (
              <ThreadMemberList
                selectedIds={[...selectedMmeberIds]}
                onItemPress={onItemPress}
                showSpace={filteredList.length - 1}
                list={filteredList}
              />
            ) : (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.SORRY_NO_MEMBERS}
              />
            )
          }
        />
      </>
    );
  },
);
