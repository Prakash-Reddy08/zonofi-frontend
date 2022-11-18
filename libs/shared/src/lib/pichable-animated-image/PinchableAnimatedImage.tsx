import React from 'react';
import { Animated, ImageProps } from 'react-native';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';

interface PinchableAnimatedImageProps {
  imageUri: string;
  style: ImageProps;
}

export const PinchableAnimatedImage: React.FC<PinchableAnimatedImageProps> = ({
  imageUri,
  style,
}) => {
  const scale = new Animated.Value(1);

  const onPinchEvent = Animated.event(
    [
      {
        nativeEvent: { scale },
      },
    ],
    {
      useNativeDriver: true,
    }
  );

  const onPinchStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  };

  return (
    <PinchGestureHandler
      onGestureEvent={onPinchEvent}
      onHandlerStateChange={onPinchStateChange}
    >
      <Animated.Image
        source={{ uri: imageUri }}
        style={{
          transform: [{ scale }],
          ...style,
        }}
        resizeMode="contain"
      />
    </PinchGestureHandler>
  );
};
