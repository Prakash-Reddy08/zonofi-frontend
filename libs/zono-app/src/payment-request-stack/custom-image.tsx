import { StyleSheet, Image, View } from 'react-native';
import React, { useLayoutEffect, useState } from 'react';
import Animated, {
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
export const CustomImage = ({ item, x, index, size, spacer }) => {
  const [aspectRatio, setAspectRatio] = useState(1);

  useLayoutEffect(() => {
    if (item.file) {
      setAspectRatio(ACTUAL_WIDTH / (ACTUAL_HEIGHT - 200));
    }
  }, [item.file]);

  const style = useAnimatedStyle(() => {
    const scale = interpolate(
      x.value,
      [(index - 2) * size, (index - 1) * size, index * size],
      [0.9, 0.9, 0.9]
    );
    return {
      transform: [{ scale }],
    };
  });

  if (!item.file) {
    return <View style={{ width: spacer - 30 }} key={index} />;
  }

  return (
    <View style={{ width: size }} key={index}>
      <Animated.View style={[styles.imageContainer, style]}>
        <Image
          source={{ uri: item.file }}
          style={[styles.image, { aspectRatio: aspectRatio }]}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: undefined,
  },
});
