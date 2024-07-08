import React, { useRef, useState } from 'react';
import { ChatSVGS } from '../../common';
import { theme } from '@zonofi/common';
import { Animated, Pressable } from 'react-native';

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
      toValue: isRotated ? 0 : 1,
      duration: 200, // Duration of the animation in milliseconds
      useNativeDriver: true,
    }).start();
    setIsRotated(!isRotated);
  };

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  const animatedStyle = {
    transform: [{ rotate: rotateInterpolate }],
  };

  return (
    <Pressable onPress={rotateIcon}>
      <Animated.View style={animatedStyle}>
        <ChatSVGS.AddButton
          width={28}
          height={28}
          color={theme.text.highlight}
        />
      </Animated.View>
    </Pressable>
  );
};
