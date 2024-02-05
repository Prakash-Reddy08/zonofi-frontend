import { LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';

export const OnboardingMessageLoadingScreen: React.FC<{
  loadingMessage: string;
}> = ({ loadingMessage }) => {
  return (
    <View>
      <LoadingSpinner size={'small'} />
      <Text>{loadingMessage}</Text>
    </View>
  );
};
