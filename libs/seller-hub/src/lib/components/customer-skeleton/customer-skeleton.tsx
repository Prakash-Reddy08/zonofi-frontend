import React from 'react';
import './customer-skeleton.scss';
import { Box, Skeleton } from '@mui/material';
import { View } from '../../common';

interface CustomerSkeleton {
  count?: number;
  className?: string;
}

export const CustomerSkeleton: React.FC<CustomerSkeleton> = ({
  count = 10,
  className = '',
}) => {
  return (
    <View className={`customer-list-skeleton ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} className="customer-list-skeleton__row">
          <Skeleton variant="circular" width={45} height={45} />

          <View className="customer-list-skeleton__text">
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="text" width="40%" height={16} />
          </View>
        </View>
      ))}
    </View>
  );
};
