import { SvgAsset, SVGS, fontConfig } from '@zonofi/design-system';
import {
  colors,
  RoundedGradientIcon,
} from '@zonofi/field-collection-design-system';
import { currencyFormat, Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import UserAccountDetails from '../user-account-details/user-account-details';

/* eslint-disable-next-line */
export interface TransactionDetailsCardProps {}

// eslint-disable-next-line no-empty-pattern
export const TransactionDetailsCard: React.FC<
  TransactionDetailsCardProps
> = () => {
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
      <UserAccountDetails
        source={'from'}
        type={'upi'}
        name={MOCK_PAYMENT_DATA.from}
        upi={{
          id: MOCK_PAYMENT_DATA.upi,
          logo: SVGS.GooglePay,
        }}
      />
      <Divider style={styles.divider} />
      <UserAccountDetails
        source="to"
        type="bank"
        name={MOCK_PAYMENT_DATA.to}
        account={{
          number: MOCK_PAYMENT_DATA.account,
          micr: MOCK_PAYMENT_DATA.micr,
          logo: SVGS.SbiLogo,
        }}
      />
      <Divider style={styles.divider} />
      <View style={styles.row}>
        <View style={styles.image}>
          <RoundedGradientIcon
            iconDetails={{
              iconName: 'coins',
              iconType: 'font-awesome5',
              iconColor: colors.white.color,
              iconSize: 15,
            }}
            colors={Object.values(colors.mintTealBlueLinearGradient)}
          />
        </View>
        <View style={styles.marginL10}>
          <Text style={styles.boldText}>
            {`${Strings.TRANSACTION_ID}: ${MOCK_PAYMENT_DATA.transactionId}`}
          </Text>
          <Text style={styles.boldText}>
            {`${Strings.PAYMENT_ID}: ${MOCK_PAYMENT_DATA.paymentId}`}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 10,
    paddingHorizontal: wp(2),
    paddingVertical: hp(1),
    width: wp(90),
    marginTop: hp(3),
  },
  row: { flexDirection: 'row', padding: hp(2) },
  image: {
    justifyContent: 'center',
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: hp(3),
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.onyx.color,
    height: 1,
  },
  marginL10: { marginLeft: wp(5) },
});

export default TransactionDetailsCard;
