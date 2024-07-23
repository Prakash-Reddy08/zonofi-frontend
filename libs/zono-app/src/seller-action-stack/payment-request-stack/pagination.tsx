import { Key } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  interpolateColor,
  Extrapolation,
} from 'react-native-reanimated';

const Dot = ({ x, index, size }) => {
  const animatedDotStyle = useAnimatedStyle(() => {
    const widthAnimation = interpolate(
      x.value,
      [(index - 1) * size, index * size, (index + 1) * size],
      [8, 18, 8],
      Extrapolation.CLAMP
    );

    const backgroundColorAnimation = interpolateColor(
      x.value,
      [(index - 1) * size, index * size, (index + 1) * size],
      ['#778093', '#0067FF', '#778093']
    );

    return {
      width: widthAnimation,
      backgroundColor: backgroundColorAnimation,
    };
  });

  return <Animated.View style={[styles.dots, animatedDotStyle]} />;
};

export const Pagination = ({ data, x, size }) => {
  return (
    <View style={styles.paginationContainer}>
      {data.map((_: any, i: Key) => {
        return <Dot key={i} x={x} index={i} size={size} />;
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  paginationContainer: {
    flexDirection: 'row',
    height: 20,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dots: {
    height: 8,
    marginHorizontal: 2,
    borderRadius: 50,
  },
});
