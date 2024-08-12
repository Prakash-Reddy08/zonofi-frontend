import React from 'react';
import { ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { globalStyles } from '../styles';

interface ListShimmerLoaderProps {
  paddingTop?: number;
  listItemCount?: number;
  height?: number | string;
  width?: number | string;
}
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const ListShimmerLoader: React.FC<ListShimmerLoaderProps> = ({
  paddingTop = 0,
  listItemCount = 6,
  height,
  width,
}) => {
  const items = Array.from({ length: listItemCount }, (_, index) => index + 1);

  return (
    <ScrollView
      contentContainerStyle={[
        globalStyles.alignItemsCenter,
        { paddingTop: paddingTop },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {items.map((_, index) => (
        <ShimmerView
          key={index}
          height={height || ACTUAL_HEIGHT * 0.25}
          width={width || ACTUAL_WIDTH * 0.9}
          visible={false}
          shimmerStyle={[globalStyles.mV10, globalStyles.borderRd16]}
        />
      ))}
    </ScrollView>
  );
};
