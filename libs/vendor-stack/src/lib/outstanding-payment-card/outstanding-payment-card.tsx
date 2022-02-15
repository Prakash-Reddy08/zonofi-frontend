import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { useGetInvoiceQuery } from '@zonofi/store';
import { Button } from '@zonofi/design-system';

/* eslint-disable-next-line */
export interface OutstandingPaymentCardProps {}

export const OutstandingPaymentCard: React.FC<
  OutstandingPaymentCardProps
> = ({}) => {
  const { data, isLoading, error } = useGetInvoiceQuery({
    buyerWorkspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
    sellerWorkspaceId: '7d78bdce-7eca-4794-b483-3cc913d8903a',

    // buyerWorkspaceId: '$(buyerWorkspaceId)',
    // sellerWorkspaceId: '$(sellerWorkspaceId)',
  });
  console.log(data, 'datttttttttttttttttttttttttttt');

  return (
    <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <Text
          style={[
            styles.fontStyleBold,
            {
              color: colors.zonoWhite.color,
              fontSize: 13,
              letterSpacing: 2,
            },
          ]}
        >
          {Strings.TOTAL_OUTSTANDING}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            paddingBottom: wp('2%'),
          }}
        >
          <View style={{ flex: 2 }}>
            <Text style={[styles.fontStyleRegular, styles.fontStyleRegular1]}>
              {Strings.RUPEE_SIGN}
              {data?.outStandingBalance}
              {/* {data?.outStandingBalance} */}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.fontStyleMedium,
                {
                  color: colors.zonoWhite.color,
                  textAlign: 'right',
                  fontSize: 12,
                },
              ]}
            >
              {Strings.OVERDUE}
            </Text>
            <Text
              style={[
                styles.fontStyleRegular,
                {
                  color: 'red',
                  textAlign: 'right',
                },
              ]}
            >
              {Strings.RUPEE_SIGN}
              {Number(data?.overDueAmount).toFixed(2)}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            paddingTop: wp('2%'),
          }}
        >
          <View style={{ flex: 2 }}>
            <Text
              style={[
                styles.fontStyleRegular,
                {
                  color: colors.zonoWhite.color,
                  fontSize: 16,
                  paddingRight: wp('2%'),
                },
              ]}
            >
              Unlock {data?.outStandingBalance} coins with above payment.
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Button
              text={Strings.PAY_NOW.toLocaleUpperCase()}
              variant={ButtonVariants.gradient_filled_action}
              gradientColors={[
                colors.teritiaryButtonBackgroundColor.firstcolor,
                colors.teritiaryButtonBackgroundColor.secondcolor,
              ]}
              textStyle={{ fontSize: 12 }}
              onPress={() => {
                console.log('HI  <<<<<<<<<<<<<<<<');
              }}
              style={{ borderColor: '#1F3447', borderWidth: 1 }}
            />
          </View>
        </View>
      </ZCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp('10%'),
  },
  cardStyle: {
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: colors.cardBackgrounds.blue,
    width: wp('90%'),
  },
  fontStyleRegular: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  fontStyleBold: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textTransform: 'uppercase',
  },
  fontStyleMedium: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    textTransform: 'uppercase',
  },
  fontStyleRegular1: {
    color: colors.zonoWhite.color,
    fontSize: 25,
    textTransform: 'uppercase',
  },
});

export default OutstandingPaymentCard;
