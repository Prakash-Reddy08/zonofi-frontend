import React, { useEffect, useRef } from 'react';
import { ChatSVGS } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { Animated } from 'react-native';
import { TouchableEvent } from '../touchable-event';
import { TrackEventType } from '@zonofi/seller-rtk-store';

interface ChatActionsButtonProps {
  isRotated: boolean;
  setIsRotated: (val: boolean) => void;
}

export const ChatActionsButton: React.FC<ChatActionsButtonProps> = ({
  isRotated,
  setIsRotated,
}) => {
  const rotation = useRef(new Animated.Value(0)).current;

  const rotateIcon = () => {
    Animated.timing(rotation, {
      toValue: !isRotated ? 0 : 1,
      duration: 200, // Duration of the animation in milliseconds
      useNativeDriver: true,
    }).start();
  };

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  const animatedStyle = {
    transform: [{ rotate: rotateInterpolate }],
  };

  useEffect(() => {
    rotateIcon();
  }, [isRotated]);

  return (
    <TouchableEvent
      activeOpacity={1}
      onPress={() => setIsRotated(!isRotated)}
      eventType={isRotated ? undefined : TrackEventType.CLICK_PLUS}
    >
      <Animated.View style={animatedStyle}>
        <ChatSVGS.AddButton
          width={28}
          height={28}
          color={theme.text.highlight}
        />
      </Animated.View>
    </TouchableEvent>
  );
};
