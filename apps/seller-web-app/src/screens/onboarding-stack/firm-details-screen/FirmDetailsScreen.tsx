import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { FirmCreationSteps } from '@zonofi/seller-onboarding-stack';
import { useNavigation } from '@react-navigation/native';
import { useNavigate } from 'react-router-dom';

export const FirmDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const navigateToSuccess = (id: string) => {
    navigate(`/workspaceSuccess?workspaceId=${id}`, {
      state: { workspaceId: id },
    });
  };

  return (
    <PatternedBackdrop>
      <FirmCreationSteps navigateToSuccess={navigateToSuccess} />
    </PatternedBackdrop>
  );
};
