import { colors } from '@zonofi/seller-design-system';
import { fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { heightPercentageToDPBoundsViewPort as hvp } from '../helpers';

/* eslint-disable-next-line */
export interface DatePickerModalDataProps {
  text: string;
  visible: boolean;
  size?: number;
  onPress: () => void;
  displayArrow?: boolean;
}

export const DatePickerModalData: React.FC<DatePickerModalDataProps> = ({
  text,
  visible,
  size = 25,
  onPress,
  displayArrow,
}) => {
  const viewOpacity = useSharedValue(0);
  const AnimatedIcon = Animated.createAnimatedComponent(Icon);
  const cardStyle = useAnimatedStyle(() => {
    const opacity = interpolate(viewOpacity.value, [0, 1], [0, 1]);
    return {
      opacity,
    };
  }, [viewOpacity]);

  const show = () => {
    viewOpacity.value = withTiming(1, {
      duration: 200,
      easing: Easing.linear,
    });
  };

  const hide = () => {
    viewOpacity.value = withTiming(0, {
      duration: 200,
      easing: Easing.linear,
    });
  };

  React.useEffect(() => {
    if (visible) {
      show();
    } else {
      hide();
    }
  }, [visible]);

  return (
    <TouchableOpacity style={styles.subContainer} onPress={onPress}>
      <Text style={styles.text}>{text}</Text>
      {displayArrow ? (
        <Icon
          type={'entypo'}
          name={'chevron-right'}
          color={colors.white.color}
          size={30}
        />
      ) : (
        <View
          style={[
            styles.iconContainer,
            {
              height: size,
              width: size,
              borderRadius: size / 2,
            },
          ]}
        >
          <AnimatedIcon
            name="checkmark-circle"
            type="ionicon"
            color={colors.munsellGreen.color}
            size={size}
            //@ts-ignore
            style={[styles.icon, cardStyle]}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  subContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(8),
    marginVertical: hp(3),
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  downArrow: { alignItems: 'flex-end', width: wp(56) },
  iconContainer: {
    borderStyle: 'solid',
    borderColor: colors.darkGunmetal.primary,
    borderWidth: 1,
    backgroundColor: colors.chineseBlack.color,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
