import {
  SVGS,
  Strings,
  ThreadDetailSection,
  TopHeader,
  colors,
  globalStyles,
  Avatar,
  hasValue,
  RemoveThreadBottomSheet,
  ZONOAPPROUTES,
  ThreadDetailItemProps,
} from '@zonofi/zono-app';
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  AddChannelMemberRequest,
  ChannelCustomer,
  ChannelTeamMember,
  ChannelTypeEnum,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useChangeChannelMemberRoleMutation,
  useLazyGetChannelDetailsQuery,
  useLeaveChannelMutation,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import MemberBottomSheetModal from './member-bottom-modal';

export const ThreadDetails: React.FC = () => {
  const [getChannelDetails, response] = useLazyGetChannelDetailsQuery();
  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, sellerWorkspaceId: sId } = channel || {};
  const workSpaceId = useAppSelector(getWorkspaceId);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const { principalWorkspaceId: sellerWorkSpaceId } = selectedPrincipalAccount;
  const { inviteId, id: userId } = userData;

  const snapPointsmember = React.useMemo(() => ['44%'], []);
  const snapPointscustomer = React.useMemo(() => ['38%'], []);
  const snapPointsremove = React.useMemo(() => ['30%'], []);

  const navigation = useNavigation();
  const route = useRoute();
  const { params } = route;

  const onBackdropPress = React.useCallback(() => {
    setCustomerSelected({} as ChannelCustomer);
    setMemberSelected({} as ChannelTeamMember);
    customerMemberRef.current?.close();
  }, []);

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();
  const [snapPoints, setSnapPoints] = useState<string[]>([]);
  const [modalNum, setModalNum] = useState<number>(0);

  const [leaveChannel, leaveChannelResponse] = useLeaveChannelMutation();
  const [removeChannelMember, removeChannelMemberResponse] =
    useRemoveChannelMemberMutation();

  const [changeMemberCustomerRole, changeMemberCustomerRoleResponse] =
    useChangeChannelMemberRoleMutation();
  //doing api call for the thread details
  useEffect(() => {
    getChannelDetails({
      workspaceId: workSpaceId,
      channelId: channelId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
    });
  }, [channelId]);

  const customerMemberRef = React.useRef<BottomSheetModal>(null);

  // creating Customer response for the UI
  const customerObj =
    response.data?.customers?.map((customer) => ({
      leftIcon: (
        <Avatar
          size={42}
          title={customer.companyName}
          styles={{ marginHorizontal: 0 }}
        />
      ),
      descText: customer.companyName || 'NA',
      subDescText: customer.name,
      onPress: () => {
        setModalNum(1);
        setSnapPoints(snapPointscustomer);
        setCustomerSelected(customer);
        customerMemberRef.current?.present();
      },
    })) || [];

  // createing a response for the UI
  const teamMemberObj =
    response.data?.teamMembers?.map((teamMember) => ({
      leftIcon: (
        <Avatar
          size={42}
          title={teamMember.employeeName}
          styles={{ marginHorizontal: 0 }}
        />
      ),
      descText: teamMember.employeeName || 'NA',
      subDescText: teamMember.role ? teamMember.role : 'Member',
      onPress: () => {
        setModalNum(1);
        setSnapPoints(snapPointsmember);
        setMemberSelected(teamMember);
        customerMemberRef.current?.present();
      },
    })) || [];

  //on Click of goBack
  const onGoBack = () => {
    navigation.canGoBack && navigation.goBack();
  };

  // TransactionDetails Object
  const TransactionDetailsObj = [
    {
      leftIcon: <SVGS.OrderIcon />,
      descText: Strings.ORDERS,
      count: '30',
      onPress: () => console.log('Orders Pressed'),
    },
    {
      leftIcon: <SVGS.InovoiceThread />,
      descText: Strings.INVOICES,
      count: '30',
      onPress: () => console.log('Invoices Pressed'),
    },
    {
      leftIcon: <SVGS.PaymentsThread />,
      descText: Strings.PAYMENTS,
      onPress: () => console.log('Payments Pressed'),
      count: '30',
    },
  ];

  // Media details obj
  const MediaDetailObj = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: () => console.log('Media Pressed'),
      count: '30',
    },
    {
      leftIcon: <SVGS.StarThread />,
      descText: Strings.STARED_MESSAGES,
      onPress: () => console.log('Stared Pressed'),
      count: '30',
    },
  ];

  // Contact details obj
  const ContactDetails = [
    {
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cerulean,
          }}
          icon={'plus'}
          iconColor={colors['lightTheme'].textFour}
        />
      ),
      textColor: colors['lightTheme'].textFour,
      descText: Strings.ADD_MEMBERS,
      showRightIcon: false,
      onPress: () => console.log('Pressed'),
    },
    {
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cloudedPearl,
          }}
          icon={'link'}
        />
      ),
      descText: Strings.INVITE_MEMBERS_VIA_LINK,
      subDescText: Strings.CLICK_TO_COPY_THE_LINK,
      showRightIcon: false,
      onPress: () => console.log('Invite members via link'),
    },
    ...customerObj,
    ...teamMemberObj,
  ];

  const LeaveThreadItemObj = [
    {
      leftIcon: <SVGS.Delete />,
      descText: Strings.LEAVE_THREAD,
      textColor: colors['lightTheme'].red70Opacity,
      showRightIcon: false,
      onPress: () => {
        setModalNum(2);
        setSnapPoints(snapPointsremove);
        customerMemberRef.current?.present();
      },
    },
    // {
    //   leftIcon: <SVGS.Delete />,
    //   textColor: colors['lightTheme'].red70Opacity,
    //   descText: Strings.DELETE_THREAD,
    //   showRightIcon: false,
    //   onPress: () => console.log('Delete thread'),
    // },
  ];

  const mainOption = [
    {
      leftIcon: (
        <Avatar
          size={42}
          title={
            hasValue(customerSelected)
              ? customerSelected?.companyName || ''
              : memberSelected?.employeeName || ''
          }
          styles={{ marginHorizontal: 0 }}
        />
      ),
      descText: hasValue(customerSelected)
        ? customerSelected?.companyName || 'NA'
        : memberSelected?.employeeName || 'NA',
      subDescText: hasValue(customerSelected)
        ? customerSelected?.name || 'NA'
        : memberSelected?.role || Strings.MEMBER,
      onPress: () => {},
      showRightIcon: false,
    },
  ];

  const ChangeMemberRole = (type: string) => {
    const payload = {
      channelId: channelId,
      workspaceId: workSpaceId,
      userId: userId,
      inviteId: inviteId,
      customerIds: [],
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
    };
    let updatedPayload: AddChannelMemberRequest;
    if (type === 'MakeAdmin') {
      updatedPayload = {
        ...payload,
        members: [{ id: memberSelected?.inviteId, role: 'admin' }],
      };
    } else {
      updatedPayload = {
        ...payload,
        members: [{ id: memberSelected?.inviteId, role: 'member' }],
      };
    }
    changeMemberCustomerRole(updatedPayload);
  };

  const bottomOptions: ThreadDetailItemProps[] = [
    {
      leftIcon: <SVGS.SmallInfoIcon />,
      descText: Strings.VIEW_INFO,
      onPress: () => {
        console.log('----VIEW_INFO pressed');
      },
      showRightIcon: false,
    },
    {
      leftIcon: <SVGS.RemoveThread />,
      descText: Strings.REMOVE_THREAD,
      onPress: () => {
        setSnapPoints(snapPointsremove);
        setModalNum(2);
      },
      textColor: colors['lightTheme'].red70Opacity,
      showRightIcon: false,
    },
  ];

  if (
    !hasValue(customerSelected) &&
    hasValue(memberSelected) &&
    (memberSelected?.role == 'MEMBER' || memberSelected?.role == null)
  ) {
    bottomOptions.splice(1, 0, {
      leftIcon: <SVGS.MakeAsAdmin />,
      descText: Strings.MAKE_AS_ADMIN,
      onPress: () => {
        ChangeMemberRole('MakeAdmin');
      },
      showRightIcon: false,
      isloading: changeMemberCustomerRoleResponse?.isLoading,
      loaderColor: colors['lightTheme'].secondaryBlack,
    });
  }

  if (
    !hasValue(customerSelected) &&
    hasValue(memberSelected) &&
    (memberSelected?.role == 'ADMIN' || memberSelected?.role == 'CUSTOMERADMIN')
  ) {
    bottomOptions.splice(1, 0, {
      leftIcon: <SVGS.RemoveAsAdmin />,
      descText: Strings.REMOVE_AS_ADMIN,
      onPress: () => ChangeMemberRole('RemoveAdmin'),
      textColor: colors['lightTheme'].red70Opacity,
      showRightIcon: false,
      isloading: changeMemberCustomerRoleResponse?.isLoading,
      loaderColor: colors['lightTheme'].red70Opacity,
    });
  }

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

  const removeFromThreadPress = () => {
    if (
      params?.isSalesRoleEnabled &&
      (hasValue(customerSelected) || hasValue(memberSelected))
    ) {
      const payload = {
        channelId: channelId,
        workspaceId: workSpaceId,
        userId: userId,
        memberIds: hasValue(memberSelected) ? [memberSelected?.inviteId] : [],
        customerIds: hasValue(customerSelected)
          ? [customerSelected?.inviteId]
          : [],
        inviteId: inviteId,
        sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      };
      removeChannelMember(payload);
    } else if (
      params?.isSalesRoleEnabled &&
      !(hasValue(customerSelected) || hasValue(memberSelected))
    ) {
      const payload = {
        workspaceId: workSpaceId,
        channelId: channelId,
        sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
        inviteId: inviteId,
      };
      leaveChannel(payload);
    }
  };

  const navigateToThreadScreen = () => {
    customerMemberRef.current?.close();
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
  };

  useEffect(() => {
    if (leaveChannelResponse.isSuccess) {
      navigateToThreadScreen();
    } else if (
      removeChannelMemberResponse.isSuccess ||
      changeMemberCustomerRoleResponse.isSuccess
    ) {
      getChannelDetails({
        workspaceId: workSpaceId,
        channelId: channelId,
        sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      });
      customerMemberRef.current?.close();
    }
  }, [
    leaveChannelResponse.isSuccess,
    removeChannelMemberResponse.isSuccess,
    changeMemberCustomerRoleResponse.isSuccess,
  ]);

  const RemoveFromThread = () => {
    return (
      <RemoveThreadBottomSheet
        title={
          (hasValue(customerSelected) || hasValue(memberSelected)) &&
          params?.isSalesRoleEnabled
            ? Strings.REMOVE_THREAD
            : params?.isSalesRoleEnabled
            ? Strings.LEAVE_THREAD
            : ''
        }
        isloading={
          leaveChannelResponse?.isLoading ||
          removeChannelMemberResponse?.isLoading
        }
        leftButtonText={Strings.CANCEL}
        onLeftButtonPress={() => {
          setCustomerSelected({} as ChannelCustomer);
          setMemberSelected({} as ChannelTeamMember);
          customerMemberRef.current?.close();
        }}
        rightButtonText={Strings.REMOVE}
        onRightButtonPress={removeFromThreadPress}
        content={
          (hasValue(customerSelected) || hasValue(memberSelected)) &&
          params?.isSalesRoleEnabled ? (
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                { color: colors['lightTheme'].darkGrey },
              ]}
            >
              {`${Strings.REMOVE} `}
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >{`${
                hasValue(customerSelected)
                  ? customerSelected?.companyName
                  : memberSelected?.employeeName
              }`}</Text>
              {` ${Strings.FROM} `}
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >{`${response.data?.channelName}`}</Text>
              {` ${Strings.THREAD}? `}
            </Text>
          ) : params?.isSalesRoleEnabled ? (
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                { color: colors['lightTheme'].darkGrey },
              ]}
            >
              {`${Strings.ARE_YOU_SURE} `}
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {`${
                  hasValue(response.data?.channelName)
                    ? response.data?.channelName
                    : ''
                }`}
              </Text>
              {` ${Strings.THREAD}? `}
              {`${Strings.ACTION_UNDONE}`}
            </Text>
          ) : (
            <Text></Text>
          )
        }
      />
    );
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText="Thread Details" onGoBack={onGoBack} />
      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mB20]}>
          <Avatar
            size={100}
            title={response.data?.channelName}
            labelStyles={[globalStyles.ttHovesDemiBold34]}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold20,
              globalStyles.mT12,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {response.data?.channelName}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              globalStyles.mT8,
              {
                color: colors['lightTheme'].darkGrey,
              },
            ]}
          >
            {response.data?.customers.length +
              response.data?.teamMembers.length}{' '}
            Members
          </Text>
        </View>
        <ThreadDetailSection items={TransactionDetailsObj} />
        <ThreadDetailSection items={MediaDetailObj} />
        <ThreadDetailSection items={ContactDetails} />

        {params?.type === ChannelTypeEnum.ISSUETHREAD && (
          <ThreadDetailSection items={LeaveThreadItemObj} />
        )}
        {params?.type === ChannelTypeEnum.CUSTOMERTHREAD &&
          params?.isSalesRoleEnabled && (
            <ThreadDetailSection items={LeaveThreadItemObj} />
          )}
        <MemberBottomSheetModal
          ref={customerMemberRef}
          snapPoints={snapPoints}
          onBackdropPress={onBackdropPress}
          content={
            modalNum === 1 ? <CustomerMemberInfo /> : <RemoveFromThread />
          }
        />
      </ScrollView>
    </View>
  );
};
