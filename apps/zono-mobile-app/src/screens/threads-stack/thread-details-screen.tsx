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
  createContactDetailObj,
  InviteUserType,
  createBottomThreadOptions,
  getLeaveThreadActions,
} from '@zonofi/zono-app';
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import {
  AddChannelMemberRequest,
  ChannelCustomer,
  ChannelTeamMember,
  ChannelTypeEnum,
  RemoveThreadAction,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useChangeChannelMemberRoleMutation,
  useLazyGetChannelDetailsQuery,
  useLeaveChannelMutation,
  useRemoveChannelMemberMutation,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import MemberBottomSheetModal from './member-bottom-modal';
import { ThreadsStackNavProps } from '../../navigation';
import { isEmpty } from 'lodash';

export const ThreadDetails: React.FC<ThreadsStackNavProps<'ThreadDetails'>> = ({
  navigation,
}) => {
  const [getChannelDetails, response] = useLazyGetChannelDetailsQuery();
  const channel = useAppSelector(getCurrentChannel);
  const {
    id: channelId,
    sellerWorkspaceId: sId,
    isActive,
    type,
    ownerId,
    customerId,
  } = channel || {};
  const workSpaceId = useAppSelector(getWorkspaceId);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const { principalWorkspaceId: sellerWorkSpaceId } = selectedPrincipalAccount;
  const { inviteId, id: userId } = userData;

  const snapPointsmember = React.useMemo(() => ['44%'], []);
  const snapPointsremove = React.useMemo(() => ['30%'], []);
  const snapPointscustomer = React.useMemo(() => ['38%'], []);

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();

  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;

  const resetSelectedData = React.useCallback(() => {
    setCustomerSelected({} as ChannelCustomer);
    setMemberSelected({} as ChannelTeamMember);
  }, []);

  const onBackdropPress = React.useCallback(() => {
    resetSelectedData();
    customerMemberRef.current?.close();
  }, []);

  const [snapPoints, setSnapPoints] = useState<string[]>([]);
  const [modalNum, setModalNum] = useState<number>(0);
  const [channelRole, setChannelRole] = useState<string>('');
  const [leaveType, setleaveType] = useState<string>('');
  const [leaveChannel, leaveChannelResponse] = useLeaveChannelMutation();
  const [removeChannelMember, removeChannelMemberResponse] =
    useRemoveChannelMemberMutation();
  const [changeMemberCustomerRole, changeMemberCustomerRoleResponse] =
    useChangeChannelMemberRoleMutation();
  const [archiveChannelThread, archiveChannelThreadResponse] =
    useUpdateThreadStateMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const customerMemberRef = React.useRef<BottomSheetModal>(null);
  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel?.customers?.find((item) => item?.inviteId === channel.customerId));

  useEffect(() => {
    if (!isEmpty(channel?.customers)) {
      const foundCustomer = channel?.customers?.find(
        (item) => item?.inviteId === channel?.customerId
      );
      if (foundCustomer) {
        setSelctedCustomer(foundCustomer);
      }
    }
  }, [channel]);

  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: customerId,
        principalWorkspaceId: sId,
      })
    );
  };
  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const isThread = threadTypes.includes(type);
  const showArchive = isThread && userId === ownerId;

  const fetchChannelDetails = () => {
    getChannelDetails({
      workspaceId: workSpaceId,
      channelId: channelId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
    });
  };

  //doing api call for the thread details
  useEffect(() => {
    fetchChannelDetails();
  }, []);

  //Various api respnse success
  useEffect(() => {
    if (response.isSuccess) {
      setChannelRole(response.data.channelRole);
    }
    if (leaveChannelResponse.isSuccess) {
      navigateToThreadScreen();
    } else if (
      removeChannelMemberResponse.isSuccess ||
      changeMemberCustomerRoleResponse.isSuccess
    ) {
      fetchChannelDetails();
      customerMemberRef.current?.close();
      resetSelectedData();
    } else if (archiveChannelThreadResponse.isSuccess) {
      navigation.goBack();
    }
  }, [
    response.isSuccess,
    leaveChannelResponse.isSuccess,
    removeChannelMemberResponse.isSuccess,
    changeMemberCustomerRoleResponse.isSuccess,
    archiveChannelThreadResponse.isSuccess,
  ]);

  const handlePress = (
    item: React.SetStateAction<ChannelCustomer | ChannelTeamMember>,
    typeOf: string
  ) => {
    setModalNum(1);
    if (typeOf === RemoveThreadAction.CUSTOMER) {
      setSnapPoints(
        type === ChannelTypeEnum.CUSTOMERTHREAD
          ? snapPointsremove
          : snapPointsmember
      );
      setCustomerSelected(item as ChannelCustomer);
    } else if (typeOf === RemoveThreadAction.MEMBER) {
      setSnapPoints(snapPointsmember);
      setMemberSelected(item as ChannelTeamMember);
    }
    customerMemberRef.current?.present();
  };

  // Creating customerObj and teamMemberObj using the reusable function
  const customerObj = response.data?.customers
    ? createContactDetailObj(
        response.data.customers,
        'companyName',
        'companyName',
        'name',
        handlePress,
        'customer'
      )
    : [];

  const teamMemberObj = response.data?.teamMembers
    ? createContactDetailObj(
        response.data.teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember'
      )
    : [];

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

  // TransactionDetails Object
  const TransactionDetailsObj = [
    {
      leftIcon: <SVGS.OrderIcon />,
      descText: Strings.ORDERS,
      onPress: () => {
        onUpdateSelectedPrincipal();
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.ORDERS_SCREEN,
        });
      },
    },
    {
      leftIcon: <SVGS.InovoiceThread />,
      descText: Strings.INVOICES,
      onPress: () => {
        onUpdateSelectedPrincipal();
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_SCREEN,
        });
      },
    },
    // {
    //   leftIcon: <SVGS.PaymentsThread />,
    //   descText: Strings.PAYMENTS,
    //   onPress: () => console.log('Payments Pressed'),

    // },
  ];

  // Media details obj
  const MediaDetailObj = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.MEDIA_SCREEN);
      },
    },
    {
      leftIcon: <SVGS.StarThread />,
      descText: Strings.STARED_MESSAGES,
      onPress: () => console.log('Stared Pressed'),
    },
  ];

  const onArchiveThread = () => {
    const payload = {
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      channelId: channelId,
      isActive: !isActive,
    };
    archiveChannelThread(payload);
  };

  const LeaveThreadItemObj = getLeaveThreadActions(
    showArchive,
    isActive,
    archiveChannelThreadResponse.isLoading,
    () => {
      setModalNum(2);
      setleaveType('main');
      setSnapPoints(snapPointsremove);
      customerMemberRef.current?.present();
    },
    onArchiveThread
  );

  //Customer/member/admin details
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

  //Change roles api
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
    let role = isSalesRoleEnabled
      ? RemoveThreadAction.ADMIN
      : RemoveThreadAction.CUSTOMERADMIN;
    if (type === RemoveThreadAction.MAKEADMIN) {
      updatedPayload = {
        ...payload,
        members: [
          {
            id: memberSelected?.inviteId,
            role: role,
          },
        ],
      };
    } else {
      updatedPayload = {
        ...payload,
        members: [{ id: memberSelected?.inviteId, role: 'member' }],
      };
    }
    changeMemberCustomerRole(updatedPayload);
  };

  const isLoading = changeMemberCustomerRoleResponse.isLoading;
  //Customer/member/admin differnt funtions
  const bottomOptions = createBottomThreadOptions({
    type,
    channelRole,
    memberSelected,
    customerSelected,
    isLoading,
    setSnapPoints,
    setModalNum,
    snapPoints: snapPointsremove,
    ChangeMemberRole,
  });

  //Remove member/admin/customer from thread apis
  const removeFromThreadPress = () => {
    //remove particular channel member
    if (hasValue(customerSelected) || hasValue(memberSelected)) {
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
    }
    //leaving thread
    else if (!(hasValue(customerSelected) || hasValue(memberSelected))) {
      const payload = {
        workspaceId: workSpaceId,
        channelId: channelId,
        sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
        inviteId: inviteId,
      };
      leaveChannel(payload);
    }
  };

  //on Click of goBack
  const onGoBack = () => {
    navigation.canGoBack && navigation.goBack();
  };

  //On leveing thread navigation
  const navigateToThreadScreen = () => {
    customerMemberRef.current?.close();
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
  };

  //Customer member mobal info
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

  //Remove modal with functionality
  const RemoveFromThread = () => {
    return (
      <RemoveThreadBottomSheet
        title={
          leaveType === RemoveThreadAction.MAIN
            ? Strings.LEAVE_THREAD
            : Strings.REMOVE_THREAD
        }
        isloading={
          leaveChannelResponse?.isLoading ||
          removeChannelMemberResponse?.isLoading
        }
        leftButtonText={Strings.CANCEL}
        onLeftButtonPress={() => {
          resetSelectedData();
          customerMemberRef.current?.close();
        }}
        rightButtonText={Strings.REMOVE}
        onRightButtonPress={removeFromThreadPress}
        content={
          leaveType === RemoveThreadAction.MAIN ? (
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
                } `}
              </Text>
              {`${Strings.THREAD}? `}
              {`${Strings.ACTION_UNDONE}`}
            </Text>
          ) : (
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
              {` ${Strings.THREAD}?`}
            </Text>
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
      <TopHeader headerText={Strings.THREAD_DETAILS} onGoBack={onGoBack} />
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
            {`${
              selectedCustomer?.distributorCode
                ? selectedCustomer?.distributorCode +
                  ' ' +
                  Strings.DOT_SEPERATOR_M +
                  ' '
                : ''
            }${
              response.data?.customers.length +
              response.data?.teamMembers.length
            } ${Strings.MEMBER}`}
          </Text>
        </View>
        <ThreadDetailSection items={TransactionDetailsObj} />
        <ThreadDetailSection items={MediaDetailObj} />
        <ThreadDetailSection items={ContactDetails} />
        {isSalesRoleEnabled ? (
          <ThreadDetailSection items={LeaveThreadItemObj} />
        ) : (
          (type === ChannelTypeEnum.GROUPTHREAD ||
            type === ChannelTypeEnum.ISSUETHREAD) && (
            <ThreadDetailSection items={LeaveThreadItemObj} />
          )
        )}
        <MemberBottomSheetModal
          ref={customerMemberRef}
          snapPoints={
            (hasValue(memberSelected) && memberSelected?.role === 'ADMIN') ||
            memberSelected?.role === 'CUSTOMERADMIN'
              ? snapPointscustomer
              : hasValue(customerSelected) &&
                (type === ChannelTypeEnum.ISSUETHREAD ||
                  type === ChannelTypeEnum.GROUPTHREAD)
              ? snapPointsremove
              : snapPoints
          }
          onBackdropPress={onBackdropPress}
          content={
            modalNum === 1 ? <CustomerMemberInfo /> : <RemoveFromThread />
          }
        />
      </ScrollView>
    </View>
  );
};
