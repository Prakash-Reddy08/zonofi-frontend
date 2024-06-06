import React from 'react';
import { Modal } from 'react-native';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import {
  PinchGestureHandler,
  PanGestureHandler,
  GestureHandlerRootView,
  State,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withTiming,
  withDecay,
} from 'react-native-reanimated';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { globalStyles } from '../../styles';

const { width, height } = Dimensions.get('window');

interface ImageZoomModalProps {
  url: string;
  onClose: () => void;
  isOpen: boolean;
}
export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({
  url,
  onClose,
  isOpen,
}) => {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const focalX = useSharedValue(0);
  const focalY = useSharedValue(0);

  const onCloseModal = () => {
    onClose();
    translateX.value = 0;
    translateY.value = 0;
    scale.value = 1;
  };

  // for zoom
  const pinchGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scale.value = event.scale;
      focalX.value = event.focalX;
      focalY.value = event.focalY;
    },
    onEnd: (event) => {
      scale.value = withTiming(1, { duration: 200 });
      translateX.value = withTiming(0, { duration: 200 });
      translateY.value = withTiming(0, { duration: 200 });
    },
  });

  //  for scroll
  const panGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = translateX.value;
      ctx.startY = translateY.value;
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd: (event) => {
      translateX.value = withTiming(0, { duration: 200 });
      translateY.value = withTiming(0, { duration: 200 });
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    const centerX = width / 2;
    const centerY = height / 2;

    const offsetX = centerX - focalX.value;
    const offsetY = centerY - focalY.value;

    const transformX = offsetX - offsetX * scale.value;
    const transformY = offsetY - offsetY * scale.value;

    return {
      transform: [
        { translateX: translateX.value + transformX },
        { translateY: translateY.value + transformY },
        { scale: scale.value },
      ],
    };
  });

  return (
    <Modal visible={isOpen} animationType="fade" onRequestClose={onCloseModal}>
      <GestureHandlerRootView style={globalStyles.flex1}>
        <PanGestureHandler onGestureEvent={panGestureHandler}>
          <Animated.View>
            <PinchGestureHandler onGestureEvent={pinchGestureHandler}>
              <Animated.View style={styles.imageContainer}>
                <Animated.Image
                  source={{ uri: url }}
                  style={[styles.image, animatedStyle]}
                />
              </Animated.View>
            </PinchGestureHandler>
          </Animated.View>
        </PanGestureHandler>
      </GestureHandlerRootView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    width: ACTUAL_WIDTH,
    height: ACTUAL_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});
