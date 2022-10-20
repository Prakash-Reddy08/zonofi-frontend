import { SellerButtonVariants } from '@zonofi/seller-utilities';
import _ from 'lodash';
import React from 'react';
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
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  gradientColors = Object.values(colors.blueLinearGradient),
  text,
  onPress,
  disabled = false,
  style,
  textStyle,
  outerStyle,
  Icon,
  isLoading = false,
}) => {
  switch (variant) {
    case SellerButtonVariants.GRADIENT:
      return (
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled}
          style={outerStyle}
        >
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 0.0 }}
            style={style ? style : styles.container}
          >
            {isLoading ? (
              <ActivityIndicator size={'small'} color={colors.white.color} />
            ) : (
              <Text style={[textStyle ? textStyle : styles.text]}>{text}</Text>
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
          <View style={style ? style : styles.plainContainer}>
            {
              isLoading ? (
                <ActivityIndicator size={'small'} color={colors.white.color} />
              ) : Icon ? (
                <View style={styles.alignmentStyle}>
                  {Icon}
                  <Text style={textStyle ? textStyle : styles.text}>
                    {text}
                  </Text>
                </View>
              )
                : (
                  <Text style={textStyle ? textStyle : styles.text}>{text}</Text>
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
    ...fontConfig.default.semiBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
  container: { paddingVertical: 18, borderRadius: 6 },
  plainContainer: {
    paddingVertical: 18,
    borderRadius: 10,
    backgroundColor: colors.gray.color,
  },
  alignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
