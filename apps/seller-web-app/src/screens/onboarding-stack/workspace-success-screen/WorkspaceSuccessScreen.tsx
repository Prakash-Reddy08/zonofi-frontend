import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { WorkspaceSuccessInfo } from '@zonofi/seller-onboarding-stack';

export const WorkspaceSuccessScreen: React.FC = () => {
  return (
    <PatternedBackdrop>
      <WorkspaceSuccessInfo />
    </PatternedBackdrop>
  );
};
