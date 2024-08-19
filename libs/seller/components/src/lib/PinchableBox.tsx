import React from 'react';
import { Animated } from 'react-native';
// import { PinchGestureHandler, State } from 'react-native-gesture-handler';

const PinchableBox = ({ imageUri, style }) => {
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
    if (event.nativeEvent.oldState === 4) {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  };

  return null

  // return (
  //   <PinchGestureHandler
  //     onGestureEvent={onPinchEvent}
  //     onHandlerStateChange={onPinchStateChange}
  //   >
  //     <Animated.Image
  //       source={{ uri: imageUri }}
  //       style={{
  //         // width: screen.width,
  //         // height: 360,
  //         transform: [{ scale }],
  //         ...style,
  //       }}
  //       resizeMode="contain"
  //     />
  //   </PinchGestureHandler>
  // );
};

export default PinchableBox;
