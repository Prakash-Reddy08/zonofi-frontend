import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

interface CustomerActivityFinanceSummaryCardProps {}
export const CustomerActivityFinanceSummaryCard: React.FC<
  CustomerActivityFinanceSummaryCardProps
> = () => {
  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={'₹2,874.45'}
        primaryHeader={Strings.COLLECTED_AMNT}
        secondaryHeader={Strings.DUE_AMNT}
        secondaryContent={'₹2,874.45'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={'₹8274.45'}
        primaryHeader={Strings.COLLECTED_AMNT}
        secondaryHeader={Strings.DUE_AMNT}
        secondaryContent={'22.45'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryContent={'₹2,874.45'}
        primaryHeader={Strings.COLLECTED_AMNT}
        secondaryHeader={Strings.DUE_AMNT}
        secondaryContent={'₹2,874.45'}
      />

      <ProgressBar
        progress={0.75}
        color={colors.emerald.color}
        style={styles.progressBar}
      />

      <Text
        style={styles.progressCompletionText}
      >{`75% ${Strings.COMPLETED}`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hvp(10),
    borderRadius: 6,
  },
  progressBar: {
    borderRadius: 5,
    backgroundColor: colors.manatee.color,
    marginHorizontal: wvp(20),
  },
  progressCompletionText: {
    textAlign: 'center',
    ...fontConfig.default.medium,
    color: colors.white.color,
    paddingTop: hvp(7),
    paddingBottom: hvp(15),
  },
});
