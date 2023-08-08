import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { AddMobileForm } from '@zonofi/seller-auth-stack';
import { useParams, useNavigate } from 'react-router-dom';

export const AddMobileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { email } = useParams();

  const navigateToOtpScreen = (value: string, isMobile?: boolean) => {
    navigate('/otp', {
      state: {
        value: value,
        isMobile: isMobile,
      },
    });
  };

  return (
    <PatternedBackdrop>
      <AddMobileForm email={email} navigateToOtpScreen={navigateToOtpScreen} />
    </PatternedBackdrop>
  );
};
