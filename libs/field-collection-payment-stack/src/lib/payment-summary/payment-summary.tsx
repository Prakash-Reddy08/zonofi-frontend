import { SvgAsset, SVGS, fontConfig } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { currencyFormat, Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PaymentSummaryProps {}

// eslint-disable-next-line no-empty-pattern
export const PaymentSummary: React.FC<PaymentSummaryProps> = ({}) => {
  const MOCK_AMOUNT = 5000;
  const MOCK_DATE_TIME = 'April 11, 2022 At 9:37 Am';
  const MOCK_PAYMENT_DATA = {
    from: 'Amaresh Interiors, Banjara Hills',
    upi: 'amaresh223456@oksb',
    to: 'Maxima Electricals',
    account: '18899000304567',
    micr: 'SBI10004567',
    transactionId: '12345678907865478',
    paymentId: 'BHGTY99088',
  };
  return (
    <View style={styles.container}>
      <SvgAsset SVGComponent={SVGS.CircularTick} height={150} width={180} />
      <Text style={styles.amountFont}>
        {currencyFormat.format(MOCK_AMOUNT)}
      </Text>
      <Text style={styles.dateTimeFont}>{MOCK_DATE_TIME}</Text>
      <View style={styles.paymentInfo}>
        <View style={styles.row}>
          <View style={styles.image}>
            <SVGS.GooglePay height={35} width={35} />
          </View>
          <View>
            <Text style={styles.boldFont}>
              {`${Strings.FROM}: ${MOCK_PAYMENT_DATA.from}`}
            </Text>
            <Text style={styles.regularFont}>{MOCK_PAYMENT_DATA.upi}</Text>
          </View>
        </View>
        <View style={styles.HDivider} />
        <View style={styles.row}>
          <View style={styles.image}>
            <SVGS.SbiLogo height={35} width={35} />
          </View>
          <View>
            <Text style={styles.boldFont}>
              {`${Strings.TO}: ${MOCK_PAYMENT_DATA.to}`}
            </Text>
            <Text style={styles.regularFont}>
              {`${Strings.ACCOUNT}: ${MOCK_PAYMENT_DATA.account}`}
            </Text>
            <Text style={styles.regularFont}>
              {`${Strings.MICR}: ${MOCK_PAYMENT_DATA.micr}`}
            </Text>
          </View>
        </View>
        <View style={styles.HDivider} />
        <View style={styles.row}>
          <View style={styles.image}>
            <LinearGradient
              colors={[
                colors.mintTealBlueLinearGradient.firstColor,
                colors.mintTealBlueLinearGradient.secondColor,
              ]}
              style={styles.imageBG}
            >
              <Icon
                name="coins"
                type="font-awesome5"
                color={colors.white.color}
                size={20}
              />
            </LinearGradient>
          </View>
          <View>
            <Text style={styles.boldFont}>
              {`${Strings.TRANSACTION_ID}: ${MOCK_PAYMENT_DATA.transactionId}`}
            </Text>
            <Text style={styles.boldFont}>
              {`${Strings.PAYMENT_ID}: ${MOCK_PAYMENT_DATA.paymentId}`}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: hp(8) },
  amountFont: {
    ...fontConfig.default.circularStdBold,
    fontSize: 42,
    color: colors.white.color,
  },
  dateTimeFont: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
  paymentInfo: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 10,
    paddingHorizontal: wp(2),
    paddingVertical: hp(2),
    width: wp(90),
    marginTop: hp(3),
  },
  row: { flexDirection: 'row' },
  image: {
    paddingLeft: wp(3),
    paddingRight: wp(5),
    paddingVertical: hp(0.5),
    justifyContent: 'center',
  },
  boldFont: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.25),
  },
  regularFont: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  HDivider: {
    backgroundColor: colors.blackRock.color,
    height: 1,
    width: '100%',
    marginVertical: hp(1),
  },
  imageBG: {
    height: 35,
    width: 35,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PaymentSummary;
