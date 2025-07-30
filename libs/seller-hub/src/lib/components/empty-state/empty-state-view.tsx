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
  console.log('message : ', message);
  return (
    <View className={`empty-state-view ${className}`}>
      <View className="empty-state-view-content">
        <img src={imageSrc} alt="Empty State" width={180} height={180} />
        <Text className="empty-state-view-content-text font-medium">
          {message}
        </Text>
      </View>
    </View>
  );
};
