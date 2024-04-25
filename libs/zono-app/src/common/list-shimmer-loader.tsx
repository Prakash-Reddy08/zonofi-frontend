import React from 'react';
import { ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';

interface ListShimmerLoaderProps {
  paddingTop?: number;
  listItemCount?: number;
}
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const ListShimmerLoader: React.FC<ListShimmerLoaderProps> = ({
  paddingTop = 0,
  listItemCount = 6,
}) => {
  const items = Array.from({ length: listItemCount }, (_, index) => index + 1);

  return (
    <ScrollView
      contentContainerStyle={{ alignItems: 'center', paddingTop: paddingTop }}
    >
      {items.map((val) => (
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.25}
          width={ACTUAL_WIDTH * 0.9}
          visible={false}
          shimmerStyle={{ marginVertical: 10, borderRadius: 20 }}
        />
      ))}
    </ScrollView>
  );
};
