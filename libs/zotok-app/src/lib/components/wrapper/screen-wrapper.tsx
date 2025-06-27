import React, { UIEventHandler } from 'react';
import './screen-wrapper.scss';
import { View } from '../../common';
import { Toast } from '../toast';
import { Header, HeaderProps } from '../header-comp';

interface ScreenWrapperProps {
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
        className={`screen-children ${childrenClassName}`}
      >
        {children}
      </View>
      <Toast />
    </View>
  );
};
