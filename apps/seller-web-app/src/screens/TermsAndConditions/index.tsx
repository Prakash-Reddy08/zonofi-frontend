import React from 'react';
import { TermsAndConditions as ZonoTermsAndConditions } from '@zonofi/seller-components';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { TermsAndConditionsScreen } from '@zonofi/seller-auth-stack';

export const TermsAndConditionsLayout = () => {
  const connectedPOD = useGetConnectedPOD();

  return connectedPOD.pod !== 'pharmConnect' ? (
    <ZonoTermsAndConditions />
  ) : (
    <TermsAndConditionsScreen />
  );
};
