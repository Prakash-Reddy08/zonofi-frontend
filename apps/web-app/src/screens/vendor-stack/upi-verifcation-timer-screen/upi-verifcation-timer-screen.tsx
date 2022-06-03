import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  colors,
  CountdownTimer,
  fontConfig,
  IconList,
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
import { formatTimeToDigitalString, Strings } from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { getPayentDetails, store, useLazyGetPaymentQuery } from '@zonofi/store';
import { useSearchParams } from 'react-router-dom';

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

export const UpiVerificationTimerScreen: React.FC = () => {

  const [searchParams] = useSearchParams();
  const order_id = searchParams.get('order_id');
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();

  React.useEffect(() => {
    getPayment(order_id)
  }, [])
  

  const paymentDetails = getPayentDetails(store.getState())
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <View style={styles.container}>
        <Text style={styles.amount}>
          {Strings.PAY_AMOUNT.replace('X', `${paymentDetails.amountToPay}`)}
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
                  <Text style={styles.time}>
                    {formatTimeToDigitalString(time)}
                  </Text>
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
            fontColor={colors.zonoWhite.color}
            fontType={fontConfig.default.circularStdRegular}
            fontSize={14}
            lineHeight={18}
          />
        </View>

        <TouchableOpacity>
          <Text style={styles.cancel}>{Strings.CANCEL_PAYMENT}</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: hp(2),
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
    alignSelf: 'flex-start',
  },
  centerAlign: { alignItems: 'center', marginTop: hp(2) },
  container: { justifyContent: 'space-around', flex: 1 },
});
