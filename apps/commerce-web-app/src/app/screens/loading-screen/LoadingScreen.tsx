import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';

export const LoadingScreen: React.FC = () => {
  return (
    <LinearGradientCard>
      <View style={{ height: '100vh' }}>
        <LoadingSpinner size={'large'} />
      </View>
    </LinearGradientCard>
  );
};
