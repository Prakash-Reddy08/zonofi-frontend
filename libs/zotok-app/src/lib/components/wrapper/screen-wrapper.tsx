import React from 'react';
import './screen-wrapper.scss';
import { View } from '../../common';
import { Toast } from '../toast';

interface ScreenWrapperProps {
  className?: string;
  children: React.ReactNode;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  className = '',
  children,
}) => {
  return (
    <View className={`screen-container ${className}`}>
      {children}
      <Toast />
    </View>
  );
};
