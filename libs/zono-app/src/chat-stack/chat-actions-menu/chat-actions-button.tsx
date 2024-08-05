import React, { useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { SVGS } from '../../assets';
import { colors } from '../../styles';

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
      <Animated.View
        style={[
          animatedStyle,
          !isRotated && { transform: [{ rotate: '0deg' }] },
        ]}
      >
        <SVGS.CreateOrder
          // @ts-ignore
          width={28}
          height={28}
          color={colors['lightTheme'].brandiesBlue}
        />
      </Animated.View>
    </Pressable>
  );
};
