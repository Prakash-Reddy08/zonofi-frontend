import { AddAuthChannelForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { View } from 'react-native';

export const AddAuthChannelScreen: React.FC = () => {
  return (
    <PatternedBackdrop showFooter={true}>
      <AddAuthChannelForm />
    </PatternedBackdrop>
  );
};
