import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';

interface GradientButtonProps {
  onPress: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  text: string;
  gradientColors?: string[];
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  onPress,
  disabled = false,
  isLoading = false,
  text,
  gradientColors = [
    colors['lightTheme'].steelBlue,
    colors['lightTheme'].japaneseIndigo,
  ],
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[globalStyles.alignSelfStretch, { opacity: disabled ? 0.6 : 1 }]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
        style={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd8,
          globalStyles.pV16,
        ]}
      >
        {isLoading ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].white}
          />
        ) : (
          <Text
            style={[
              globalStyles.poppinBold16,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {text}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};
