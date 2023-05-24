import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { FirmCreationSteps } from '@zonofi/seller-onboarding-stack';
import { useNavigation } from '@react-navigation/native';

export const FirmDetailsScreen: React.FC = () => {
  const navigation = useNavigation();

  const navigateToSuccess = (id: string) => {
    // @ts-ignore
    navigation.navigate('workspaceSuccess', { workspaceId: id });
  };

  return (
    <PatternedBackdrop>
      <FirmCreationSteps navigateToSuccess={navigateToSuccess} />
    </PatternedBackdrop>
  );
};
