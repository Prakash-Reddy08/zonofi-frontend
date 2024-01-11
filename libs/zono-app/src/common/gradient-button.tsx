import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface GradientButtonProps {
  onPress: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  text: string;
  icon?: JSX.Element;
  gradientColor?: string[];
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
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
    UltimateConfig.APP === AppName.PHARMCONNECT
      ? globalStyles.borderRd6
      : globalStyles.borderRd50,
    globalStyles.pV16,
  ],
  textStyle = [
    globalStyles.poppinBold16,
    { color: colors['lightTheme'].textTertiary },
  ],
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[globalStyles.alignSelfStretch, { opacity: disabled ? 0.6 : 1 }]}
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
            size={'small'}
            color={colors['lightTheme'].white}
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
