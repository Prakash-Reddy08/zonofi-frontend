import { StyleSheet } from 'react-native';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { Divider } from 'react-native-paper';
import React from 'react';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CheckinLoaderCard = () => {
  return (
    <View style={styles.container}>
      {Array(3)
        .fill(0)
        .map((_, index) => (
          <React.Fragment key={index}>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
              <AvatarLoader />
              <TextLoader />
            </View>
            {index !== 2 && <Divider style={styles.divider} />}
          </React.Fragment>
        ))}
    </View>
  );
};

const AvatarLoader = () => (
  <ShimmerView
    height={ACTUAL_HEIGHT * 0.03}
    width={ACTUAL_WIDTH * 0.07}
    visible={false}
    shimmerStyle={[globalStyles.mL12, globalStyles.borderRd100]}
  />
);

const TextLoader = () => (
  <ShimmerView
    height={ACTUAL_HEIGHT * 0.05}
    width={ACTUAL_WIDTH * 0.66}
    visible={false}
    shimmerStyle={[globalStyles.borderRd6]}
  />
);

const styles = StyleSheet.create({
  container: {
    ...globalStyles.flex1,
    ...globalStyles.pV16,
    ...globalStyles.borderRd12,
    backgroundColor: colors['lightTheme'].white,
  },
  divider: {
    ...globalStyles.divider,
    ...globalStyles.mV16,
  },
});
