import { colors, IconInfoCard } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { getSelectedCustomerInfo, store } from '@zonofi/zono-money-store';

/* eslint-disable-next-line */
export interface InvoiceInfoIconCardGroupProps {}

export const InvoiceInfoIconCardGroup: React.FC<
  InvoiceInfoIconCardGroupProps
> = () => {
  const customerInfo = getSelectedCustomerInfo(store.getState());
  return (
    <View style={styles.infoCardContainer}>
      <IconInfoCard
        header={Strings.AMOUNT_RUPPES.replace(
          'X',
          customerInfo ? customerInfo.outStandingBalance.toLocaleString() : '0'
        )}
        subheader={Strings.TOTAL_OUTSTANDING}
        iconName="document-text-outline"
        iconType="ionicon"
        containerStyle={[styles.infoCard, styles.marginR10]}
        iconContainerStyle={styles.marginL2}
      />
      <IconInfoCard
        header={Strings.AMOUNT_RUPPES.replace(
          'X',
          customerInfo ? customerInfo.overdueAmount.toLocaleString() : '0'
        )}
        headerColor={colors.frenchRaspberry.color}
        subheader={Strings.OVER_DUE}
        iconName="document-text-outline"
        iconType="ionicon"
        containerStyle={styles.infoCard}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  infoCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCard: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    borderRadius: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  marginR10: { marginRight: wp(2) },
  marginL2: { marginLeft: -wp(5) },
});
