import { SellerButtonVariants, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface ButtonProps {
  variant: 'gradient' | 'plain';
  gradientColors?: string[];
  text: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  isLoading?: boolean;
  outerStyle?: StyleProp<ViewStyle>;
  Icon?: React.ReactChild;
  plainColor?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  gradientColors,
  text,
  onPress,
  disabled = false,
  style,
  textStyle,
  outerStyle,
  Icon,
  isLoading = false,
  plainColor,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  switch (variant) {
    case SellerButtonVariants.GRADIENT:
      return (
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          style={outerStyle}
        >
          <LinearGradient
            colors={gradientColors ?? Object.values(theme.gradientFilter)}
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 0.0 }}
            style={style ? style : styles.container}
          >
            {isLoading ? (
              <ActivityIndicator size={'small'} color={colors.white.color} />
            ) : (
              <Text
                style={[
                  textStyle
                    ? textStyle
                    : [styles.text, theme.fontConfig.semiBold],
                ]}
              >
                {text}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      );
    case SellerButtonVariants.PLAIN:
      return (
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          style={outerStyle}
        >
          <View
            style={[
              style ? style : styles.plainContainer,
              {
                backgroundColor: plainColor ?? theme.disabledButton.background,
              },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator size={'small'} color={colors.white.color} />
            ) : (
              <View style={styles.alignmentStyle}>
                {Icon && Icon}
                <Text
                  style={
                    textStyle
                      ? textStyle
                      : [
                          styles.text,
                          theme.fontConfig.semiBold,
                          { color: theme.disabledButton.text },
                        ]
                  }
                >
                  {text}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      );
    default:
      return (
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          style={outerStyle}
        >
          <View style={style ? style : styles.plainContainer}>
            <Text style={textStyle ? textStyle : styles.text}>{text}</Text>
          </View>
        </TouchableOpacity>
      );
  }
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  container: { paddingVertical: 18, borderRadius: 6 },
  plainContainer: {
    paddingVertical: 18,
    borderRadius: 10,
  },
  alignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
