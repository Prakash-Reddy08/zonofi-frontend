import { colors, globalStyles } from '../../styles';
import { Pressable, View } from 'react-native';
import { Text } from '../../common';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';
import { PaymentActivity } from '@zonofi/seller-rtk-store';
import { ActivityProps } from './types';
import { VisitActivity } from '../../types';
import { SVGS } from '../../assets';
import { StyleSheet } from 'react-native';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';

export type PaymentActivities = ActivityProps & PaymentActivity;
export const PaymentActivityItem: React.FC<PaymentActivities> = ({
  date,
  amountPaid,
  paymentMode,
  paymentRefCode,
  id,
}) => {
  const navigation = useNavigation();
  const onNavigateToPaymentDetails = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PAYMNET_DETAILS_SCREEN,
      params: {
        id,
      },
    });
  };

  return (
    <View style={[globalStyles.gap4]}>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${moment(date).utc().format('Do MMM, hh:mm A')} •  ${
          VisitActivity.PAYMENT
        }`}
      </Text>
      <View style={[globalStyles.flexRow, globalStyles.flexWrap]}>
        <Text style={[styles.textGrey]}>
          {`${getCalculatedAmount(amountPaid?.toString())} ${
            paymentMode ? ' • ' + paymentMode : ''
          }`}
        </Text>
        {!!paymentRefCode && (
          <Pressable
            onPress={onNavigateToPaymentDetails}
            style={globalStyles.flexRowAlCenter}
          >
            <Text style={styles.textGrey}> • </Text>
            <Text style={styles.linktextUnderline}>{paymentRefCode}</Text>
            <SVGS.ExternalLinkXS style={[globalStyles.mT2, globalStyles.mL4]} />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  linktextUnderline: {
    ...globalStyles.ttHovesRegular12,
    ...globalStyles.textUnderline,
    color: colors['lightTheme'].brandiesBlue,
  },
  textGrey: {
    ...globalStyles.ttHovesRegular12,
    color: colors['lightTheme'].textSecondary,
  },
});
