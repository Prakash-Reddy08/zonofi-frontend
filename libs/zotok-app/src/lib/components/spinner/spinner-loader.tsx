import React from 'react';
import { View } from '@zonofi/zotok-app';
import { CircularProgress } from '@mui/material';
import './spinner-loader.scss';

interface SpinnerLoaderProps {
  size?: number;
  className?: string;
}

export const SpinnerLoader: React.FC<SpinnerLoaderProps> = ({
  size = 24,
  className = '',
}) => {
  return (
    <View className={`spinner-loader ${className}`}>
      <CircularProgress color="inherit" size={size} />
    </View>
  );
};
