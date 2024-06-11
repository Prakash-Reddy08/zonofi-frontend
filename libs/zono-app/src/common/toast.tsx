import React, { useEffect } from 'react';
import { ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AppName, ErrorVariants } from '../types';
import {
  dispatch,
  getToast,
  hideToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Text } from 'react-native';
import UltimateConfig from 'react-native-ultimate-config';

const ToastVariantConfig = {
  [ErrorVariants.SUCCESS]: {
    backgroundColor: colors['lightTheme'].americanGreen,
    icon: <SVGS.TickWhite />,
  },
  [ErrorVariants.DANGER]: {
    backgroundColor: colors['lightTheme'].cherryRed,
    icon: <SVGS.WarningWhite />,
  },
  [ErrorVariants.WARNING]: {
    backgroundColor: colors['lightTheme'].tangerine,
    icon: <SVGS.WarningWhite />,
  },
};

interface ToastProps {
  position?: {
    top?: number;
    bottom?: number;
  };
}

export const Toast: React.FC<ToastProps> = ({
  position = {
    top: 30,
    bottom: 0,
  },
}) => {
  const toast = useAppSelector(getToast);
  const { canDisplay, message } = toast;
  const { backgroundColor, icon } = ToastVariantConfig[toast.type];
  const viewStyle = useAnimatedStyle(() => {
    return {
      opacity: withSpring(canDisplay ? 1 : 0),
    };
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(hideToast());
    }, 2000);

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

  return (
    <Animated.View
      style={[
        globalStyles.alignSelfCenter,
        globalStyles.posAbsolute,
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.borderRd8
          : globalStyles.borderRd24,
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.pH8,
        {
          backgroundColor: backgroundColor,
          height: 40,
          maxWidth: ACTUAL_WIDTH * 0.75,
        },
        position,
        viewStyle,
      ]}
    >
      {icon}
      <Text
        style={[
          globalStyles.poppinMedium12,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textTertiary },
          icon && globalStyles.mL4,
        ]}
      >
        {message}
      </Text>
    </Animated.View>
  );
};
