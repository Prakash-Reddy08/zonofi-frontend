import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const ThreadsListLoader: React.FC = () => {
  return Array.from({ length: 10 }).map((_) => <ThreadItemLoader />);
};

const ThreadItemLoader: React.FC = () => {
  return (
    <View style={[styles.container, globalStyles.pH16]}>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.gap12]}
      >
        <AvatarLoader />
        <View style={[globalStyles.gap4]}>
          <TextLoader />
          <TextLoader />
        </View>
        <View style={[globalStyles.gap10, globalStyles.alignItemsCenter]}>
          <CountLoader />
          <DateLoader />
        </View>
      </View>
    </View>
  );
};

const AvatarLoader: React.FC = () => (
  <ShimmerView
    height={ACTUAL_HEIGHT * 0.04}
    width={ACTUAL_WIDTH * 0.09}
    visible={false}
    shimmerStyle={[globalStyles.borderRd100]}
  />
);

const TextLoader: React.FC = () => (
  <ShimmerView
    height={ACTUAL_HEIGHT * 0.02}
    width={ACTUAL_WIDTH * 0.66}
    visible={false}
    shimmerStyle={[globalStyles.borderRd6]}
  />
);
const DateLoader: React.FC = () => (
  <ShimmerView
    height={ACTUAL_HEIGHT * 0.01}
    width={ACTUAL_WIDTH * 0.1}
    visible={false}
    shimmerStyle={[globalStyles.borderRd6]}
  />
);

const CountLoader: React.FC = () => (
  <ShimmerView
    height={ACTUAL_HEIGHT * 0.02}
    width={ACTUAL_WIDTH * 0.04}
    visible={false}
    shimmerStyle={[globalStyles.borderRd100]}
  />
);

const styles = StyleSheet.create({
  container: {
    ...globalStyles.flex1,
    ...globalStyles.pV16,
    ...globalStyles.pH16,
    ...globalStyles.borderRd12,
    backgroundColor: colors['lightTheme'].white,
  },
});
