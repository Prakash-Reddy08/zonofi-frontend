import {
  BackButton,
  colors,
  fontConfig,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface AnimatedHeaderProps {
  scrollPosition: Animated.Value;
  selectedTab: string;
}

export const VendorAnimatedHeader: React.FC<AnimatedHeaderProps> = ({
  scrollPosition,
  selectedTab,
}) => {
  const AnimatedLinearGradient =
    Animated.createAnimatedComponent(LinearGradient);
  const MIN_HEADER_HEIGHT = hp(8);
  const MAX_HEADER_HEIGHT = hp(12);

  const headerHeight = scrollPosition.interpolate({
    inputRange: [0, 500],
    outputRange: [MAX_HEADER_HEIGHT, MIN_HEADER_HEIGHT],
    extrapolate: 'clamp',
  });

  const textOpacity = scrollPosition.interpolate({
    inputRange: [0, 400, 600],
    outputRange: [0, 0.2, 1],
    extrapolate: 'clamp',
  });

  const textLeftOffset = scrollPosition.interpolate({
    inputRange: [0, 400],
    outputRange: [-wp(5), 0],
    extrapolateLeft: 'identity',
    extrapolateRight: 'clamp',
  });
  return (
    <AnimatedLinearGradient
      colors={[
        colors.headerGradient.firstColor,
        colors.headerGradient.secondColor,
      ]}
      style={[
        {
          height: headerHeight,
        },
        styles.container,
      ]}
    >
      <View style={styles.left}>
        <TouchableOpacity>
          {
            //@ts-ignore
            <BackButton isNative={true} />
          }
        </TouchableOpacity>

        <Animated.Text
          style={[
            {
              opacity: textOpacity,
              transform: [{ translateX: textLeftOffset }],
            },
            styles.animatedText,
          ]}
        >
          {selectedTab}
        </Animated.Text>
      </View>

      <TouchableOpacity>
        <Text style={styles.text}>
          {Strings.ADD_INVOICE.toLocaleUpperCase()}
        </Text>
      </TouchableOpacity>
    </AnimatedLinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('100%'),
    justifyContent: 'space-between',
    paddingHorizontal: wp(2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  animatedText: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
  },
  text: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    letterSpacing: 2,
    fontSize: 14,
  },
});
