import React, { useEffect } from 'react';
import { Modal, View, Text } from 'react-native';
import { ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { ErrorVariants } from '../types';
import {
  dispatch,
  getToast,
  hideToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

const ToastVariantConfig = {
  [ErrorVariants.SUCCESS]: {
    backgroundColor: colors['lightTheme'].lightNyanza,
    icon: <SVGS.AcceptTick />,
  },
  [ErrorVariants.DANGER]: {
    backgroundColor: colors['lightTheme'].champagnePinkDark,
    icon: <SVGS.Warning />,
  },
};

export const Toast: React.FC = () => {
  const toast = useAppSelector(getToast);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(hideToast());
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast.canDisplay]);

  const { backgroundColor, icon } = ToastVariantConfig[toast.type];

  return (
    <Modal transparent={true} animationType="fade" visible={toast.canDisplay}>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft0,
          globalStyles.posRight0,
          globalStyles.posBottom20,
          globalStyles.flexColAlCenterJcCenter,
        ]}
      >
        <View
          style={[
            {
              maxWidth: ACTUAL_WIDTH * 0.75,
              backgroundColor,
            },
            globalStyles.flexRowAlCenterJcSpaceEve,
            globalStyles.pH16,
            globalStyles.pV12,
            globalStyles.borderR45,
          ]}
        >
          {icon}
          <Text
            style={[
              globalStyles.poppinMedium12,
              { color: colors['lightTheme'].textPrimary },
              icon && globalStyles.mL4,
            ]}
          >
            {toast.message}
          </Text>
        </View>
      </View>
    </Modal>
  );
};
