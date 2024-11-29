import React from 'react';
import { ScrollView, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { globalStyles } from '../styles';
import { StyleProp } from 'react-native';

interface ListShimmerLoaderProps {
  paddingTop?: number;
  listItemCount?: number;
  height?: number | string;
  width?: number | string;
  shimmerStyle?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
}
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const ListShimmerLoader: React.FC<ListShimmerLoaderProps> = ({
  paddingTop = 0,
  listItemCount = 6,
  height,
  width,
  shimmerStyle,
  containerStyle,
}) => {
  const items = Array.from({ length: listItemCount }, (_, index) => index + 1);

  return (
    <ScrollView
      contentContainerStyle={[
        globalStyles.alignItemsCenter,
        { paddingTop: paddingTop },
        containerStyle,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {items.map((_, index) => (
        <ShimmerView
          key={index}
          height={height || ACTUAL_HEIGHT * 0.25}
          width={width || ACTUAL_WIDTH * 0.9}
          visible={false}
          shimmerStyle={[
            globalStyles.mV10,
            globalStyles.borderRd16,
            shimmerStyle,
          ]}
        />
      ))}
    </ScrollView>
  );
};
