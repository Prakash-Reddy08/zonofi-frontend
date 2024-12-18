import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
  ColorValue,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface GradientButtonProps {
  onPress: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  text: string;
  icon?: JSX.Element;
  gradientColor?: string[];
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  loaderStyle?: StyleProp<ViewStyle>;
  loaderColor?: ColorValue;
  loaderSize?: number | 'small' | 'large';
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  onPress,
  disabled = false,
  isLoading = false,
  text,
  icon,
  gradientColor = Object.values(colors['lightTheme'].darkBlueGradient),
  containerStyle = [
    globalStyles.alignItemsCenter,
    globalStyles.borderRd10,
    globalStyles.pV16,
  ],
  textStyle = [
    globalStyles.ttHovesDemiBold16,
    { color: colors['lightTheme'].textTertiary },
  ],
  loaderStyle,
  loaderColor = colors['lightTheme'].white,
  loaderSize = 'small',
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[globalStyles.alignSelfStretch, { opacity: disabled ? 0.6 : 1 }]}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={gradientColor}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0.3 }}
        angle={200}
        style={containerStyle}
      >
        {isLoading ? (
          <ActivityIndicator
            size={loaderSize}
            color={loaderColor}
            style={loaderStyle}
          />
        ) : (
          <View style={[globalStyles.flexRowAlCenter]}>
            {icon}
            <Text style={textStyle}>{text}</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};
