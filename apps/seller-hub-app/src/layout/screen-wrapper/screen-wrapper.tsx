import React, { UIEventHandler } from 'react';
import './screen-wrapper.scss';
import { Header, HeaderProps } from '../header/header';
import { Toast, View } from '@zonofi/seller-hub';

export interface ScreenWrapperProps {
  containerClassName?: string;
  children: React.ReactNode;
  childrenClassName?: string;
  headerProps?: HeaderProps;
  onScroll?: UIEventHandler<HTMLDivElement>;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  containerClassName = '',
  childrenClassName = '',
  children,
  headerProps,
  onScroll,
}) => {
  return (
    <View className={`screen-container ${containerClassName}`}>
      {headerProps && <Header {...headerProps} />}
      <View
        onScroll={onScroll}
        className={`screen-children ${childrenClassName} ${
          headerProps?.showSearchWindow ? 'extra-padding' : ''
        }`}
      >
        {children}
      </View>
      <Toast />
    </View>
  );
};
