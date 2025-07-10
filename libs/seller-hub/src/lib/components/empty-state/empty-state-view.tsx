import React from 'react';
import './empty-state-view.scss';
import { View, Text } from '../../common';

interface EmptyStateViewProps {
  imageSrc: string;
  message: string;
  className?: string;
}

export const EmptyStateView: React.FC<EmptyStateViewProps> = ({
  imageSrc,
  message,
  className = '',
}) => {
  return (
    <View className={`empty-state-view ${className}`}>
      <>
        <img src={imageSrc} alt="Empty State" />
        <Text className="empty-state-view-text font-medium">{message}</Text>
      </>
    </View>
  );
};
