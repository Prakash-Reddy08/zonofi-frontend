import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  colors,
  CountdownTimer,
  fontConfig,
  IconList,
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Strings } from '@zonofi/helpers';

export const UpiPaymentVerificationTimerScreen: React.FC<
  VendorStackNavProps<'UpiPaymentVerificationTimerScreen'>
> = ({ navigation }) => {
  const formatTime = (remainingTime: number) => {
    const mins = Math.floor(remainingTime / 60);
    const secs = remainingTime % 60;
    const minutes = mins.toString().length === 1 ? '0' + mins : mins;
    const seconds = secs.toString().length === 1 ? '0' + secs : secs;
    return `${minutes}:${seconds}`;
  };

  const infoList = [
    {
      icon: { type: 'cellphone', color: colors.zonoGrey.color },
      text: Strings.UPI_INSTRUCTIONS_STEP1,
    },
    {
      icon: { type: 'bell-ring', color: colors.zonoGrey.color },
      text: Strings.UPI_INSTRUCTIONS_STEP2,
    },
    {
      icon: { type: 'thumb-up-outline', color: colors.zonoGrey.color },
      text: Strings.UPI_INSTRUCTIONS_STEP3,
    },
  ];
  return (
    <LinearBackgroundWrapper headerShown={true} style={styles.container}>
      <Text style={styles.amount}>
        {Strings.PAY_AMOUNT.replace('X', '500')}
      </Text>
      <View style={styles.centerAlign}>
        <CountdownTimer
          duration={300}
          timerSize={210}
          colors={[
            colors.textLinearGradientColor.secondColor,
            colors.textLinearGradientColor.firstColor,
          ]}
          direction={'vertical'}
          offsets={[0.6, 0.8]}
          strokeColor={colors.blackLinearGradient.secondcolor}
          component={(time) => (
            <>
              <View style={styles.timerContainer}>
                <Text style={styles.time}>{formatTime(time)}</Text>
              </View>
              <Text style={styles.expire}>{Strings.PAYMENT_EXPIRE_5}</Text>
            </>
          )}
        />
        <Text style={styles.approve}>{Strings.APPROVE_REQUEST_TIMER}</Text>
        <IconList
          isSectionHeader={true}
          list={infoList}
          sectionHeader={Strings.UPI_HOW_IT_WORKS}
          sectionHeaderStyle={styles.listHeader}
          listItemTextStyle={styles.listTitle}
          iconStyle={styles.listIcon}
        />
      </View>

      <TouchableOpacity>
        <Text style={styles.cancel}>{Strings.CANCEL_PAYMENT}</Text>
      </TouchableOpacity>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  listHeader: {
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    color: colors.zonoWhite.color,
  },
  listTitle: {
    fontSize: 14,
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    lineHeight: 18,
  },
  listIcon: {
    backgroundColor: colors.lightvioletLineargradient.secondcolor,
    borderRadius: 50,
  },
  cancel: {
    fontSize: 16,
    ...fontConfig.default.mulishBold,
    color: colors.zonoGreen.color,
    alignSelf: 'center',
    paddingBottom: hp(4),
  },
  approve: {
    ...fontConfig.default.circularStdRegular,
    color: colors.lightGrey.color,
    fontSize: 12,
    marginTop: hp(2),
    marginBottom: hp(2)
  },
  expire: {
    fontSize: 8,
    ...fontConfig.default.circularStdBold,
    color: colors.zonoWhite.color,
  },
  time: {
    fontSize: 46,
    ...fontConfig.default.circularStdBold,
    color: colors.zonoWhite.color,
  },
  timerContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  amount: {
    fontSize: 20,
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    paddingLeft: 10,
  },
  centerAlign: { alignItems: 'center' },
  container: { justifyContent: 'space-between', flex: 1 },
});
