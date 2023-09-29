import { GstValidationForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const GstValidationScreen: React.FC = () => {
  const navigate = useNavigate();

  const navigateToGetStarted = () => navigate('/get-started');
  const navigateToFirmDetails = () => navigate('/firmDetails');

  return (
    <PatternedBackdrop showFooter={true}>
      <GstValidationForm
        goBack={navigateToGetStarted}
        navigate={navigateToFirmDetails}
      />
    </PatternedBackdrop>
  );
};
