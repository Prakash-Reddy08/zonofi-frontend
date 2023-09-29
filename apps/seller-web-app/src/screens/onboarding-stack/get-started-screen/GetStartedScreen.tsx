import { GetStarted } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const GetStartedScreen: React.FC = () => {
  const navigate = useNavigate();

  const navigateToGstValidation = () => navigate('/gst');

  return (
    <PatternedBackdrop>
      <GetStarted navigate={navigateToGstValidation} />
    </PatternedBackdrop>
  );
};
