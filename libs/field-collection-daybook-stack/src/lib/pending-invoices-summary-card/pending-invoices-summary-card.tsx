import {
    colors,
    GradientBorderCard,
    RoundedGradientIcon,
  } from '@zonofi/field-collection-design-system';
  import {
    PaymentMedium,
    Strings,
    useAppSelector,
  } from '@zonofi/helpers';
  import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
  } from 'react-native-responsive-screen';
  import React from 'react';
  
  import { View, Text, StyleSheet } from 'react-native';
  import { Divider } from 'react-native-paper';
  import { AmountCollectedInfoBox } from '../amount-collected-info-box/amount-collected-info-box';
  import { fontConfig } from '@zonofi/design-system';
  import {
    getFieldCollectionPaymentSummary,
  } from '@zonofi/store';
  import _ from 'lodash';
  
  /* eslint-disable-next-line */
  
  export const PendingInvoicesSummaryCard: React.FC = () => {
    const response = useAppSelector(getFieldCollectionPaymentSummary);
  
    return (
      <GradientBorderCard
        firstColor={colors.redVioletLinearGradient.firstColor}
        secondColor={colors.redVioletLinearGradient.secondColor}
        borderRadius={10}
        borderWidth={1.5}
        innerCardStyle={styles.cardContainer}
        outerCardStyle={styles.outerCard}
      >
        <View style={styles.collectionContainer}>
          <View style={styles.flexColumn}>
            <Text style={styles.regular40}>
              {Strings.AMOUNT_RUPPES.replace(
                'X',
                (response?.totalAmount || 0)?.toLocaleString()
              )}
            </Text>
            <Text style={styles.regular14}>{Strings.TOTAL_COLLECTION}</Text>
          </View>
          <RoundedGradientIcon
            colors={Object.values(colors.mintTealBlueLinearGradient)}
            iconDetails={{
              iconColor: colors.white.color,
              iconName: 'coins',
              iconSize: 20,
              iconType: 'font-awesome5',
            }}
          />
        </View>
        <Divider style={styles.divider} />
        <View style={styles.amountInfoContainer}>
          <AmountCollectedInfoBox
            amount={_.sumBy(
              response?.payments?.filter(
                (x) =>
                  x.paymentMode === PaymentMedium.ONLINE ||
                  x.paymentMode === PaymentMedium.UPI
              ),
              'amount'
            )}
            paymentMethod="online"
          />
          <AmountCollectedInfoBox
            amount={_.sumBy(
              response?.payments?.filter(
                (x) => x.paymentMode === PaymentMedium.CASH
              ),
              'amount'
            )}
            paymentMethod="cash"
          />
          <AmountCollectedInfoBox
            amount={_.sumBy(
              response?.payments?.filter(
                (x) => x.paymentMode === PaymentMedium.CHEQUE
              ),
              'amount'
            )}
            paymentMethod="cheque"
          />
        </View>
      </GradientBorderCard>
    );
  };
  
  const styles = StyleSheet.create({
    outerCard: { marginTop: hp(3) },
    cardContainer: {
      flexDirection: 'column',
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
    collectionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: wp(4),
      paddingTop: hp(2),
    },
    amountInfoContainer: { flexDirection: 'row', justifyContent: 'space-evenly' },
    flexColumn: { flexDirection: 'column' },
    regular40: {
      ...fontConfig.default.circularStdRegular,
      fontSize: 40,
      color: colors.white.color,
    },
    regular14: {
      ...fontConfig.default.circularStdRegular,
      fontSize: 14,
      color: colors.white.color,
    },
    divider: {
      backgroundColor: colors.slateGrey.color,
      height: 1,
      marginTop: hp(1.5),
    },
  });
  