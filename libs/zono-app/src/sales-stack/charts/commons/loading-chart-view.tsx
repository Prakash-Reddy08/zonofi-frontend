import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from 'libs/zono-app/src/constants';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerView = createShimmerPlaceholder(LinearGradient);
export const LoadingChartView = () => {
  return (
    <ShimmerView
      height={ACTUAL_HEIGHT * 0.35}
      width={ACTUAL_WIDTH * 0.84}
      visible={false}
      shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
    />
  );
};
