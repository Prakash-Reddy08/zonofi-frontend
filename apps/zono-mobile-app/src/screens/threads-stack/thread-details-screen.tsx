import {
  SVGS,
  Strings,
  ThreadDetailSection,
  TopHeader,
  colors,
  globalStyles,
  Avatar,
  BottomSheetModalWrapper,
  hasValue,
} from '@zonofi/zono-app';
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';

export const ThreadDetails: React.FC = () => {
  const navigation = useNavigation();
  const [getChannelDetails, response] = useLazyGetChannelDetailsQuery();
  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, sellerWorkspaceId: sId } = channel;
  const workSpaceId = useAppSelector(getWorkspaceId);
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;

  const snapPointsmember = React.useMemo(() => ['44%'], [])
  const snapPointscustomer = React.useMemo(() => ['38%'], [])
  const snapPointsremove = React.useMemo(() => ['30%'], [])
  const insets = useSafeAreaInsets();
  const statusBarHeight = insets.top;

  const onBackdropPress = React.useCallback(() => {
    setCustomerSelected({} as ChannelCustomer)
    setMemberSelected({} as ChannelTeamMember)
    customerMemberRef.current?.close();
  }, []);

  const [customerSelected, setCustomerSelected] = useState<ChannelCustomer | undefined>();
  const [memberSelected, setMemberSelected] = useState<ChannelTeamMember | undefined>();

  //doing api call for the thread details
  useEffect(() => {
    getChannelDetails({
      workspaceId: workSpaceId,
      channelId: channelId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
    });
  }, [channelId]);

  const customerMemberRef = React.useRef<BottomSheetModal>(null);
  const removeThreadRef = React.useRef<BottomSheetModal>(null);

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
      onPress: () => { setCustomerSelected(customer), customerMemberRef.current?.present() }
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
      onPress: () => { setMemberSelected(teamMember), customerMemberRef.current?.present() }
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
      onPress: () => console.log('Leave thread'),
    },
    {
      leftIcon: <SVGS.Delete />,
      textColor: colors['lightTheme'].red70Opacity,
      descText: Strings.DELETE_THREAD,
      showRightIcon: false,
      onPress: () => console.log('Delete thread'),
    },
  ];


  const MemberBottomSheetModal = () => {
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
            styles={{ marginHorizontal: 0 }} />
        ),
        descText: hasValue(customerSelected) ? customerSelected?.companyName || 'NA' : memberSelected?.employeeName || 'NA',
        subDescText: hasValue(customerSelected) ? customerSelected?.name || 'NA' : memberSelected?.role || Strings.MEMBER,
        onPress: () => { },
        showRightIcon: false
      }
    ]

    const bottomOptions = [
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
          customerMemberRef.current?.dismiss();
          removeThreadRef.current?.present()
        },
        textColor: colors['lightTheme'].red70Opacity,
        showRightIcon: false,
      },
    ];

    if (!hasValue(customerSelected) && hasValue(memberSelected) && ((memberSelected?.role == 'MEMBER') || (memberSelected?.role == null))) {
      bottomOptions.splice(1, 0, {
        leftIcon: <SVGS.MakeAsAdmin />,
        descText: Strings.MAKE_AS_ADMIN,
        onPress: () => {
          console.log('----MAKE_AS_ADMIN pressed');
        },
        showRightIcon: false,
      });
    }

    if (!hasValue(customerSelected) && hasValue(memberSelected) && memberSelected?.role == 'ADMIN') {
      bottomOptions.splice(1, 0, {
        leftIcon: <SVGS.RemoveAsAdmin />,
        descText: Strings.REMOVE_AS_ADMIN,
        onPress: () => {
          console.log('----REMOVE_AS_ADMIN pressed');
        },
        textColor: colors['lightTheme'].red70Opacity,
        showRightIcon: false,
      });
    }

    return (
      <BottomSheetModalWrapper
        ref={customerMemberRef}
        snapPoints={hasValue(customerSelected) ? snapPointscustomer : snapPointsmember}
        topInset={statusBarHeight}
        enablePanDownToClose={false}
        onBackdropPress={onBackdropPress}
        handleStyle={[globalStyles.borderRdTop16, { backgroundColor: colors['lightTheme'].cloudedPearl }]}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <View style={[globalStyles.flex1, globalStyles.pH20, { backgroundColor: colors['lightTheme'].cloudedPearl }]}>
            <View style={[
              globalStyles.flexRow,
              globalStyles.mB10
            ]}>
              <TouchableOpacity
                onPress={onBackdropPress}>
                <Text style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].brandiesBlue }
                ]}>{Strings.CLOSE}</Text>
              </TouchableOpacity>

              <View style={globalStyles.centerItem}>
                <Text style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].secondaryBlack }
                ]}>{Strings.MEMBER}</Text>
              </View>
            </View>
            <ThreadDetailSection Items={mainOption} />
            <ThreadDetailSection Items={bottomOptions} />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    )
  }

  const RemoveThreadModal = () => {
    return (
      <BottomSheetModalWrapper
        ref={removeThreadRef}
        snapPoints={snapPointsremove}
        topInset={statusBarHeight}
        enablePanDownToClose={false}
        onBackdropPress={() => removeThreadRef.current?.close()}
        handleStyle={[globalStyles.borderRdTop16, { backgroundColor: colors['lightTheme'].cloudedPearl }]}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <View style={[globalStyles.pH20, globalStyles.flex1, { backgroundColor: colors['lightTheme'].cloudedPearl }]}>
            <View style={[
              globalStyles.alignItemsCenter,
              globalStyles.justifyContentCenter
            ]}>
              <Text style={[
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].secondaryBlack }
              ]}>{Strings.REMOVE_THREAD}</Text>
            </View>
            <View style={[
              globalStyles.alCentJcCenter,
              globalStyles.width100,
              globalStyles.pV20,
              globalStyles.pH10,
              globalStyles.borderRd16,
              globalStyles.mV20,
              { backgroundColor: colors['lightTheme'].white }
            ]}>
              <Text style={[
                globalStyles.ttHovesRegular16,
                { color: colors['lightTheme'].darkGrey }
              ]}>{`${Strings.REMOVE} `}<Text style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack }
              ]}>{`${hasValue(customerSelected) ? customerSelected?.companyName : memberSelected?.employeeName}`}</Text>{` ${Strings.FROM} `}<Text style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack }
              ]}>{`${response.data?.channelName}`}</Text>{` ${Strings.THREAD}? `}</Text>
            </View>
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <TouchableOpacity
                onPress={() => {
                  setCustomerSelected({} as ChannelCustomer)
                  setMemberSelected({} as ChannelTeamMember)
                  removeThreadRef.current?.close()
                }}
                style={[globalStyles.removeThreadButton, {
                  backgroundColor: colors['lightTheme'].grayishblue,
                }]}>
                <Text style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].secondaryBlack }
                ]}>{Strings.CANCEL}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[globalStyles.removeThreadButton, {
                backgroundColor: colors['lightTheme'].red70Opacity,
              }]}>
                <Text style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].white }
                ]}>{Strings.REMOVE}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    )
  }

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText="Thread Details" onGoBack={onGoBack} />
      <ScrollView style={[globalStyles.mH12]} showsVerticalScrollIndicator={false}>
        <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mB20]}>
          <Avatar
            size={100}
            // profileUrl={
            //   'https://avatars.discourse-cdn.com/v4/letter/m/e47774/288.png'
            // }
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
        <ThreadDetailSection Items={TransactionDetailsObj} />
        <ThreadDetailSection Items={MediaDetailObj} />
        <ThreadDetailSection Items={ContactDetails} />
        <ThreadDetailSection Items={LeaveThreadItemObj} />
      </ScrollView>
      {MemberBottomSheetModal()}
      {RemoveThreadModal()}
    </View>
  );
}