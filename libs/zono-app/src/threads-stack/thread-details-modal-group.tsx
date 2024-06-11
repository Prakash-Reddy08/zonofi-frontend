import { Ref, forwardRef } from 'react';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ThreadDetailsModalRef } from '../types';
import { MemberBottomSheetModal } from './member-bottom-modal';
import {
  ChannelCustomer,
  ChannelDetails,
  ChannelTeamMember,
  ChannelTypeEnum,
  RemoveThreadAction,
} from '@zonofi/seller-rtk-store';
import { hasValue } from '../helpers';
import { ModalWrapper } from '../common';
import { Strings } from '../constants';
import { ActivityIndicator, Text, View, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  ForwardItem,
  ForwardThreadList,
  RemoveThreadBottomSheet,
} from '../chat-stack';
import { ThreadDetailSection } from './thread-detail-section';

interface ThreadDetailsModalGroupProps {
  memberSelected: ChannelTeamMember | undefined;
  customerSelected: ChannelCustomer | undefined;
  type?: ChannelTypeEnum;
  snapPointscustomer: string[];
  snapPointsremove: string[];
  snapPoints: string[];
  onRightPress: () => void;
  initialSelectedIds: Array<string>;
  selectedIds: Array<string>;
  setSelectedIds: (ids: Array<string>) => void;
  dataloading: boolean;
  list: Array<any>;
  onItemPress: (id: string) => void;
  resetSelectedData: () => void;
  modalNum: number;
  channel: ChannelDetails;
  leaveType: string;
  removeFromThreadPress: () => void;
  mainOption: Array<any>;
  bottomOptions: Array<any>;
  removeLoading: boolean;
  rightLoader: boolean;
}

export const ThreadDetailsModalGroup = forwardRef(
  (props: ThreadDetailsModalGroupProps, ref: Ref<ThreadDetailsModalRef>) => {
    const {
      memberSelected,
      customerSelected,
      type,
      snapPointscustomer,
      snapPointsremove,
      snapPoints,
      onRightPress,
      initialSelectedIds,
      selectedIds,
      setSelectedIds,
      dataloading,
      list,
      onItemPress,
      resetSelectedData,
      modalNum,
      channel,
      leaveType,
      removeFromThreadPress,
      mainOption,
      bottomOptions,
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

    const onBackdropPress = React.useCallback(() => {
      resetSelectedData();
      customerMemberRef.current?.close();
      addmemberModalRef.current?.close();
    }, []);

    // ----- Mmember/Admin info and functionality modal with role change options -----
    const CustomerMemberInfo = () => {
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
          <ThreadDetailSection items={mainOption} />
          <ThreadDetailSection items={bottomOptions} />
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
    const RemoveFromThread = () => {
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
            resetSelectedData();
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

    const filteredList: { title: string; data: ForwardItem[] }[] =
      React.useMemo(() => {
        const filteredMembers = !!searchText
          ? list.filter((member) =>
              member.name.toLowerCase().includes(searchText.toLowerCase())
            )
          : list;

        return [
          {
            title: Strings.TEAM_MEMBERS,
            data: filteredMembers?.map(({ id, name }, index) => ({
              id: id,
              name: name || '-',
              isFirst: index === 0,
              isLast: index === filteredMembers.length - 1,
              disabled: initialSelectedIds.includes(id),
            })),
          },
        ];
      }, [list, initialSelectedIds, searchText]);

    return (
      <>
        <MemberBottomSheetModal
          ref={customerMemberRef}
          snapPoints={
            channel?.channelRole === 'ADMIN' ||
            channel?.channelRole === 'CUSTOMERADMIN'
              ? memberSelected?.role === 'ADMIN' ||
                memberSelected?.role === 'CUSTOMERADMIN'
                ? snapPointscustomer
                : type === ChannelTypeEnum.ISSUETHREAD ||
                  type === ChannelTypeEnum.GROUPTHREAD
                ? snapPointsremove
                : snapPoints
              : snapPointsremove
          }
          onBackdropPress={onBackdropPress}
          content={
            modalNum === 1 ? <CustomerMemberInfo /> : <RemoveFromThread />
          }
        />

        <ModalWrapper
          ref={addmemberModalRef}
          title={Strings.ADD_MEMBERS}
          leftText={Strings.CLOSE}
          rightText={Strings.ADD}
          onLeftPress={() => {
            setSearchText('');
            setSelectedIds([]);
            addmemberModalRef.current?.close();
          }}
          loading={rightLoader}
          onSearchChangeText={(text: string) => handleSearchChange(text)}
          onBackdropPress={onBackdropPress}
          onRightPress={() => {
            onRightPress(), setSearchText('');
          }}
          onCrossIconPress={() => setSearchText('')}
          content={
            dataloading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryTextBlack}
                style={[globalStyles.mT20]}
              />
            ) : (
              <ForwardThreadList
                selectedIds={[...initialSelectedIds, ...selectedIds]}
                onItemPress={onItemPress}
                showSpace={filteredList.length - 1}
                list={filteredList}
              />
            )
          }
        />
      </>
    );
  }
);
