import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { globalStyles } from '../styles';
import { View } from 'react-native';

interface FiltersLoaderProps {
  count: number;
  direction?: 'row' | 'column';
  width?: number;
}

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const FiltersLoader: React.FC<FiltersLoaderProps> = ({
  count,
  direction = 'column',
  width = 0.4,
}) => {
  return (
    <View style={[globalStyles.gap10, { flexDirection: direction }]}>
      {Array.from({ length: count }).map((_, index) => (
        <ShimmerView
          key={index}
          height={ACTUAL_HEIGHT * 0.04}
          width={ACTUAL_WIDTH * width}
          visible={false}
          shimmerStyle={[globalStyles.borderRd6, globalStyles.mH12]}
        />
      ))}
    </View>
  );
};
