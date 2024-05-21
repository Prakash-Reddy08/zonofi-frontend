import {
  SVGS,
  Strings,
  ThreadDetailSection,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useEffect } from 'react';
import { Avatar } from '@zonofi/zono-app';
import { View, Text, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  getCurrentChannelId,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';

export const ThreadDetails: React.FC = () => {
  const navigation = useNavigation();
  const [getChannelDetails, response] = useLazyGetChannelDetailsQuery();
  const channelId = useAppSelector(getCurrentChannelId);
  const workSpaceId = useAppSelector(getWorkspaceId);
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;

  //doing api call for the thread details
  useEffect(() => {
    getChannelDetails({
      workspaceId: workSpaceId,
      channelId: channelId,
      sellerWorkspaceId: sellerWorkSpaceId,
    });
  }, [channelId]);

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
      onPress: () => undefined,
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
      onPress: () => undefined,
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

  // const ItemFun = (ItemsObj) => {
  //   return ItemsObj.map((item, index) => {
  //     return (
  //       <>
  //         <ThreadDetailItem item={item} />
  //         {index !== ItemsObj.length - 1 && (
  //           <Divider style={[globalStyles.divider, globalStyles.mV16]} />
  //         )}
  //       </>
  //     );
  //   });
  // };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText="Thread Details" onGoBack={onGoBack} />
      <ScrollView style={[globalStyles.mH12]}>
        <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mB20]}>
          <Avatar
            size={100}
            profileUrl={
              'https://avatars.discourse-cdn.com/v4/letter/m/e47774/288.png'
            }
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
        <ThreadDetailSection Items={TransactionDetailsObj}/>
        <ThreadDetailSection Items={MediaDetailObj}/>
        <ThreadDetailSection Items={ContactDetails}/>
        <ThreadDetailSection Items={LeaveThreadItemObj}/>
      </ScrollView>
    </View>
  );
};

// const styles = StyleSheet.create({
//   container: {
//     ...globalStyles.pV20,
//     ...globalStyles.mT12,
//     ...globalStyles.width100,
//     ...globalStyles.borderRd12,
//     backgroundColor: colors['lightTheme'].white,
//   },
// });
