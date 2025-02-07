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
  [ErrorVariants.CHECKIN_SUCCESS]: {
    backgroundColor: colors['lightTheme'].green10,
    icon: <SVGS.CheckinSuccessBlack width={24} height={24} />,
  },
  [ErrorVariants.CHECKIN_FAILED]: {
    backgroundColor: colors['lightTheme'].red,
    icon: <SVGS.CheckinFailed width={24} height={24} />,
  },
};

export interface ToastProps {
  position?: {
    top?: number;
  };
}

export const Toast: React.FC<ToastProps> = ({
  position = {
    top: 90,
  },
}) => {
  const toast = useAppSelector(getToast);
  const { canDisplay, message } = toast;
  const { backgroundColor, icon } = ToastVariantConfig[toast.type];
  const viewStyle = useAnimatedStyle(() => {
    return {
      opacity: withSpring(canDisplay ? 1 : 0),
      zIndex: withSpring(canDisplay ? 9999 : 0),
      pointerEvents: canDisplay ? 'auto' : 'none', // Disable touch interaction when hidden
    };
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(hideToast());
    }, 3000);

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
  return (
    <Animated.View
      style={[
        viewStyle,
        globalStyles.shadowGreylightEffect,
        globalStyles.width100,
        globalStyles.p14,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.bottomBorderR10,
        globalStyles.posAbsolute,
        position,
        {
          backgroundColor: backgroundColor,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        {icon}
        <View style={[globalStyles.width86]}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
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
      <TouchableOpacity
        onPress={onCrossPress}
        style={[globalStyles.alignItemsCenter]}
      >
        <Icon name="close" type="antdesign" color="black" size={22} />
      </TouchableOpacity>
    </Animated.View>
  );
};
