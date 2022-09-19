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
    getPendingInvoicesSummary,
  } from '@zonofi/store';
  import _ from 'lodash';
    
  export const PendingInvoicesSummaryCard: React.FC = () => {
    const response = useAppSelector(getPendingInvoicesSummary);
  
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
                (response?.totalInvoicesAmount || 0)?.toLocaleString()
              )}
            </Text>
            <Text style={styles.regular14}>{Strings.TOTAL_PENDING_INVOICES_AMOUNT}</Text>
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
            amount={response?.totalPaidInvoiceAmount || 0}
            paymentMethod="Paid Invoice Amount"
          />
          <AmountCollectedInfoBox
            amount={response?.totalUnpaidInvoiceAmount || 0}
            paymentMethod="Unpaid Invoice Amount"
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
  