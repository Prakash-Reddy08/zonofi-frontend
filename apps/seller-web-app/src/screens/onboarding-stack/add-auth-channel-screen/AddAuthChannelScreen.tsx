import { AddAuthChannelForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';

export const AddAuthChannelScreen: React.FC = () => {
  return (
    <PatternedBackdrop showFooter={true}>
      <AddAuthChannelForm />
    </PatternedBackdrop>
  );
};
