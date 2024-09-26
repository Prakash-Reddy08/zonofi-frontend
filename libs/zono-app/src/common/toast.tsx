import { useEffect } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import {
  ErrorVariants,
  dispatch,
  getToast,
  hideToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Text } from './text';
import { ACTUAL_WIDTH } from '../constants';

const ToastVariantConfig = {
  [ErrorVariants.SUCCESS]: {
    backgroundColor: colors['lightTheme'].green10,
    //@ts-ignore
    icon: <SVGS.Verified width={20} height={20} />,
  },
  [ErrorVariants.DANGER]: {
    backgroundColor: colors['lightTheme'].red10,
    //@ts-ignore
    icon: <SVGS.ThreadWarning width={24} height={24} />,
  },
  [ErrorVariants.WARNING]: {
    backgroundColor: colors['lightTheme'].red10,
    //@ts-ignore
    icon: <SVGS.ThreadWarning width={24} height={24} />,
  },
};

interface ToastProps {
  position?: 'top' | 'bottom'; // Position prop to determine Toast or Snackbar
}

export const Toast: React.FC<ToastProps> = ({ position = 'top' }) => {
  const toast = useAppSelector(getToast);
  const { canDisplay, message } = toast;
  const { backgroundColor, icon } = ToastVariantConfig[toast.type];
  const isToast = position === 'top';
  const timout = isToast ? 3000 : 2000;

  const viewStyle = useAnimatedStyle(() => {
    return {
      opacity: withSpring(canDisplay ? 1 : 0),
      zIndex: withSpring(canDisplay ? 9999 : 0),
    };
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(hideToast());
    }, timout);

    return () => {
      clearTimeout(timer);
    };
  }, [canDisplay]);

  // hiding toast on component unmount
  useEffect(() => {
    return () => {
      dispatch(hideToast());
    };
  }, []);

  const onCrossPress = () => {
    dispatch(hideToast());
  };

  const positionStyle = isToast
    ? { top: 90 } // Position for Toast
    : { bottom: 90, left: ACTUAL_WIDTH / 2.5 }; // Position for Snackbar

  return (
    <Animated.View
      style={[
        viewStyle,
        globalStyles.shadowGreylightEffect,
        isToast ? globalStyles.width100 : { width: '22%' },
        isToast ? globalStyles.p14 : globalStyles.pV10,
        !isToast && globalStyles.pL10,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        isToast ? globalStyles.bottomBorderR10 : globalStyles.borderRd16,
        globalStyles.posAbsolute,
        positionStyle,
        {
          backgroundColor: backgroundColor,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        {isToast && icon}
        <View style={[globalStyles.width86]}>
          <Text
            style={[
              isToast
                ? globalStyles.ttHovesMedium14
                : globalStyles.ttHovesDemiBold14,
              globalStyles.mL10,
              {
                color: colors['lightTheme'].secondaryBlack,
              },
            ]}
          >
            {message}
          </Text>
        </View>
      </View>
      {isToast && (
        <TouchableOpacity
          onPress={onCrossPress}
          style={[globalStyles.alignItemsCenter]}
        >
          <Icon name="close" type="antdesign" color="black" size={22} />
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};
