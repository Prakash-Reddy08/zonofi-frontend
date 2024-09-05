import React from 'react';
import {
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface FloatingButtonProps {
  viewStyle?: StyleProp<ViewStyle>;
  iconComponent: JSX.Element;
  title: string;
  titleStyle?: StyleProp<TextStyle>;
  onFloatingButtonPress?: () => void;
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
  viewStyle,
  iconComponent,
  title,
  titleStyle,
  onFloatingButtonPress,
}) => {
  const translateY = React.useRef(new Animated.Value(100)).current;

  React.useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        viewStyle,
        globalStyles.posAbsolute,
        globalStyles.posBottom30,
        globalStyles.posRight20,
        {
          zIndex: 1000,
          transform: [{ translateY: translateY }],
        },
      ]}
    >
      <TouchableOpacity
        onPress={onFloatingButtonPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.borderRd32,
          globalStyles.pV6,
          globalStyles.pH20,
          {
            backgroundColor: colors['lightTheme'].black,
          },
        ]}
      >
        {iconComponent}
        <Text
          style={[
            titleStyle,
            globalStyles.poppinMedium18,
            globalStyles.mL6,
            globalStyles.mT4,
            {
              color: colors['lightTheme'].white,
            },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
