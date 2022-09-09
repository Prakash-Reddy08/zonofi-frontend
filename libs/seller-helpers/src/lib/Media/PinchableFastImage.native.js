import React, {memo} from 'react'
import { Animated } from 'react-native'
import { PinchGestureHandler, State } from 'react-native-gesture-handler'
import FastImage from 'react-native-fast-image';

// export default FastImage;

const PinchableFastImage = (props) => {
  const scale = new Animated.Value(1)
  const onPinchEvent = Animated.event(
    [{nativeEvent: {scale}}],
    {useNativeDriver: true}
  )

  const onPinchStateChange = event => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true
      }).start()
    }
  }

  return (
    <PinchGestureHandler
      onGestureEvent={onPinchEvent}
      onHandlerStateChange={onPinchStateChange}>
      <Animated.Image
        {...props}
        style={[
          ...props.style, {
          transform: [{ scale }],
        }]}
        source={{
          ...props.source,
          headers: props.tempHeaders,
        }}
      />
    </PinchGestureHandler>
  )
}

const preventReRender = (prevProps, nextProps) => {
  return prevProps.source.uri === nextProps.source.uri
}

export default memo(PinchableFastImage, preventReRender);
