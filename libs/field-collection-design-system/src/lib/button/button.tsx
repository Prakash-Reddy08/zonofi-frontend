import { fontConfig } from '@zonofi/design-system';
import { FCButtonVariants, ShimmerTextRefObject } from '@zonofi/helpers';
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
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { ShimmerText } from '../shimmer-text/shimmer-text';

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
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  gradientColors = Object.values(colors.redVioletLinearGradient),
  text,
  onPress,
  disabled = false,
  style,
  textStyle,
  isLoading = false,
}) => {
  const refLinearGradient = React.useRef<ShimmerTextRefObject>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!loading) {
      refLinearGradient.current?.show();
    } else {
      refLinearGradient.current?.hide();
    }
  }, [loading]);

  React.useEffect(() => {
    setLoading(isLoading);
  }, [isLoading]);

  switch (variant) {
    case FCButtonVariants.GRADIENT:
      return (
        <TouchableOpacity onPress={onPress} disabled={disabled}>
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 1 }}
            style={style ? style : styles.container}
          >
            {
              <ShimmerText
                textStyle={textStyle ? textStyle : styles.text}
                text={text}
                shimmerStyle={{
                  marginVertical: 0,
                  alignSelf: 'center',
                  height: hp(4),
                }}
                ref={refLinearGradient}
                shimmerColors={Object.values(colors.mintTealBlueLinearGradient)}
                width={wp(40)}
              />
            }
          </LinearGradient>
        </TouchableOpacity>
      );
    case FCButtonVariants.PLAIN:
      return (
        <TouchableOpacity onPress={onPress} disabled={disabled}>
          <View style={style ? style : styles.plainContainer}>
            <Text style={textStyle ? textStyle : styles.text}>{text}</Text>
          </View>
        </TouchableOpacity>
      );
    default:
      return (
        <TouchableOpacity onPress={onPress} disabled={disabled}>
          <View style={style ? style : styles.plainContainer}>
            <Text style={textStyle ? textStyle : styles.text}>{text}</Text>
          </View>
        </TouchableOpacity>
      );
  }
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    textAlign: 'center',
    color: colors.white.color,
  },
  container: { paddingVertical: 18, borderRadius: 10 },
  plainContainer: {
    paddingVertical: 18,
    borderRadius: 10,
    backgroundColor: colors.charlestonGrey.color,
  },
});
