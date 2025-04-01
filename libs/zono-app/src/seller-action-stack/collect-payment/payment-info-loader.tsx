import { View, StyleProp, ViewStyle } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { Divider } from '../../common';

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

export const PaymentInfoLoader = () => {
  const skeletonItems = Array(5).fill(null);

  return (
    <View>
      {skeletonItems.map((_, index) => (
        <View>
          <View
            key={`skeleton-${index}`}
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mV16]}
          >
            <ShimmerItem
              width={ACTUAL_WIDTH * 0.25}
              height={ACTUAL_HEIGHT * 0.022}
            />
            <ShimmerItem
              width={ACTUAL_WIDTH * 0.35}
              height={ACTUAL_HEIGHT * 0.022}
            />
          </View>
          {index !== skeletonItems.length - 1 && (
            <Divider
              style={[
                globalStyles.alignSelfFlexEnd,
                {
                  width: ACTUAL_WIDTH * 0.8,
                  backgroundColor: colors['lightTheme'].mistGray,
                },
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );
};
