import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { FirmCreationSteps } from '@zonofi/seller-onboarding-stack';
import { useNavigate } from 'react-router-dom';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export const FirmDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const navigateToSuccess = (id: string) => {
    navigate(`/workspaceSuccess?workspaceId=${id}`, {
      state: { workspaceId: id },
    });
  };
  const connectedPOD = useGetConnectedPOD();
  
  return (
    <PatternedBackdrop>
      <FirmCreationSteps
        navigateToSuccess={navigateToSuccess}
        isHideMapLocationStep={connectedPOD.pod === 'pharmConnect'}
      />
    </PatternedBackdrop>
  );
};
