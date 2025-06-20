import React, { useEffect, useState } from 'react';
import './toast.scss';
import {
  dispatch,
  ErrorVariants,
  getToast,
  hideToast,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { SVGS } from '../../assets';

const ToastVariantConfig = {
  [ErrorVariants.SUCCESS]: {
    icon: SVGS.CheckDone,
  },
  [ErrorVariants.DANGER]: {
    icon: SVGS.DangerIcon,
  },
  [ErrorVariants.WARNING]: {
    icon: SVGS.DangerIcon,
  },
};

export const Toast: React.FC = () => {
  const toast = useAppSelector(getToast);
  const { canDisplay, message } = toast;
  const { icon } = ToastVariantConfig[toast?.type] || {};
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (canDisplay) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
    return undefined;
  }, [canDisplay]);

  useEffect(() => {
    return () => {
      dispatch(hideToast());
    };
  }, []);

  return (
    <View className={`toast-container ${show ? 'visible' : ''}`}>
      <View className={`toast-container-card ${toast?.type?.toLowerCase()}`}>
        <img src={icon} />
        <Text className="toast-container-text font-regular">{message}</Text>
      </View>
    </View>
  );
};
