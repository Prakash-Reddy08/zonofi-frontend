import { View, StyleProp, ViewStyle } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_WIDTH } from '../../../constants';

type ShimmerItemProps = {
  width: number;
  height: number;
  style?: StyleProp<ViewStyle>;
};

const ShimmerItem = ({ width, height, style = [] }: ShimmerItemProps) => {
  return (
    <ShimmerPlaceholder
      style={[globalStyles.borderRd6, { width, height }, style]}
      shimmerColors={[
        colors['lightTheme'].lightGray,
        colors['lightTheme'].white,
        colors['lightTheme'].lightGray,
      ]}
      LinearGradient={LinearGradient}
    />
  );
};

export const PaymentMethodsLoader = () => {
  const skeletonItems = Array(5).fill(null);

  return (
    <View style={[globalStyles.pH18, globalStyles.pB6]}>
      {skeletonItems.map((_, index) => (
        <View
          key={`skeleton-${index}`}
          style={[globalStyles.flexRow, globalStyles.mV16]}
        >
          <ShimmerItem
            width={21}
            height={21}
            style={[globalStyles.borderRd12, globalStyles.alignSelfCenter]}
          />
          <ShimmerItem
            width={55}
            height={55}
            style={[globalStyles.borderRd8, globalStyles.mH12]}
          />
          <View style={globalStyles.flex1}>
            <ShimmerItem width={ACTUAL_WIDTH * 0.25} height={12} />
            <ShimmerItem
              width={ACTUAL_WIDTH * 0.45}
              height={12}
              style={globalStyles.mT6}
            />
            <ShimmerItem
              width={ACTUAL_WIDTH * 0.45}
              height={12}
              style={globalStyles.mT6}
            />
          </View>
        </View>
      ))}
    </View>
  );
};
