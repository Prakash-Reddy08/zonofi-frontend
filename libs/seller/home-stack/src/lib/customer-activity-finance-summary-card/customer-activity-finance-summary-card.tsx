import { colors, fontConfig } from '@zonofi/seller-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerText } from '@zonofi/field-collection-design-system';

interface CustomerActivityFinanceSummaryCardProps {}
export const CustomerActivityFinanceSummaryCard: React.FC<
  CustomerActivityFinanceSummaryCardProps
> = () => {
  //This is just to explain the loading process, please use the loading
  //provided by rtk query.
  const [loading, setLoading] = React.useState(true);
  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 800);
  }, []);

  React.useEffect(() => {
    if (!loading) {
      contentRef.current?.show();
    } else {
      contentRef.current?.hide();
    }
  }, [loading]);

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
        indeterminate={loading}
        color={colors.emerald.color}
        style={styles.progressBar}
      />

      <ShimmerText
        ref={contentRef}
        width={wvp(105)}
        text={`75% ${Strings.COMPLETED}`}
        textStyle={styles.progressCompletionText}
        shimmerStyle={{ alignItems: 'center' }}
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
