import { colors } from '@zonofi/seller-design-system';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';

/* eslint-disable-next-line */
export interface TransactionSummaryCardProps {}

export const TransactionSummaryCard: React.FC<
  TransactionSummaryCardProps
> = ({}) => {
  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={'₹2,874.45'}
        primaryHeader={Strings.OPENG_BALANCE}
        secondaryHeader={Strings.TO_PAY}
        secondaryContent={'₹2,874.45'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={'₹2,874.45'}
        primaryHeader={Strings.CREDITED}
        primaryContentColor={colors.crayolaGreen.color}
        secondaryHeader={Strings.DEBITED}
        secondaryContent={'₹2,874.45'}
        secondaryContentColor={colors.venetianRed.color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hvp(10),
    borderRadius: 6,
  },
});
