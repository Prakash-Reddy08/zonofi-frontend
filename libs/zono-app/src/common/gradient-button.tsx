import React from 'react';
import {
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
  ColorValue,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { Text } from './text';
import { TouchableEvent } from './touchable-event';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { ActivityIndicator } from 'react-native-paper';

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
  eventType?: TrackEventType;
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
  eventType,
}) => {
  return (
    <TouchableEvent
      onPress={onPress}
      disabled={disabled}
      style={[globalStyles.alignSelfStretch, { opacity: disabled ? 0.6 : 1 }]}
      activeOpacity={0.7}
      eventType={eventType}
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
            style={loaderStyle}
            theme={{ colors: { primary: colors['lightTheme'].white } }}
          />
        ) : (
          <View style={[globalStyles.flexRowAlCenter]}>
            {icon}
            <Text style={textStyle}>{text}</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableEvent>
  );
};
