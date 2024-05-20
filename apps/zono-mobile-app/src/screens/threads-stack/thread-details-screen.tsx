import {
  SVGS,
  ThreadDetailItem,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { Avatar } from '@zonofi/zono-app';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Divider } from 'react-native-paper';

export const ThreadDetails: React.FC = () => {
  const navigation = useNavigation();

  const onGoBack = () => {
    navigation.canGoBack && navigation.goBack();
  };

  const TransactionDetailsObj = [
    {
      leftIcon: <SVGS.OrderIcon />,
      descText: 'Orders',
      count: '30',
      onPress: () => console.log('Orders Pressed'),
    },
    {
      leftIcon: <SVGS.InovoiceThread />,
      descText: 'Invoices',
      count: '30',
      onPress: () => console.log('Invoices Pressed'),
    },
    {
      leftIcon: <SVGS.PaymentsThread />,
      descText: 'Payments',
      onPress: () => console.log('Payments Pressed'),
      count: '30',
    },
  ];

  const MediaDetailObj = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: 'Media, Links & Docs',
      onPress: () => console.log('Media Pressed'),
      count: '30',
    },
    {
      leftIcon: <SVGS.StarThread />,
      descText: 'Stared Messages',
      onPress: () => console.log('Stared Pressed'),
      count: '30',
    },
  ];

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
      descText: 'Add members',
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
      descText: 'Invite members via link',
      subDescText: 'Click to copy the link.',
      showRightIcon: false,
      onPress: () => console.log('Invite members via link'),
    },
  ];

  const LeaveThreadItemObj = [
    {
      leftIcon: <SVGS.Delete />,
      descText: 'Leave Thread',
      textColor: colors['lightTheme'].red70Opacity,
      showRightIcon: false,
      onPress: () => console.log('Leave thread'),
    },
    {
      leftIcon: <SVGS.Delete />,
      textColor: colors['lightTheme'].red70Opacity,
      descText: 'Delete Thread(Group/Issue)',
      showRightIcon: false,
      onPress: () => console.log('Delete thread'),
    },
  ];

  const ItemFun = (ItemsObj) => {
    return ItemsObj.map((item, index) => {
      return (
        <>
          <ThreadDetailItem item={item} />
          {index !== ItemsObj.length - 1 && (
            <Divider style={[globalStyles.divider, globalStyles.mV16]} />
          )}
        </>
      );
    });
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
            Apple Pharmaceuticals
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
            48578URU8374 • 12 Members
          </Text>
        </View>
        <View style={styles.container}>{ItemFun(TransactionDetailsObj)}</View>
        <View style={styles.container}>{ItemFun(MediaDetailObj)}</View>
        <View style={styles.container}>{ItemFun(ContactDetails)}</View>
        <View style={styles.container}>{ItemFun(LeaveThreadItemObj)}</View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.pV20,
    ...globalStyles.mT12,
    ...globalStyles.width100,
    ...globalStyles.borderRd12,
    backgroundColor: colors['lightTheme'].white,
  },
});
