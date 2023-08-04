import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { WorkspaceSuccessInfo } from '@zonofi/seller-onboarding-stack';
import { useParams } from 'react-router-dom';

export const WorkspaceSuccessScreen: React.FC = () => {
  const { workspaceId } = useParams();

  return (
    <PatternedBackdrop>
      <WorkspaceSuccessInfo workspaceId={workspaceId} />
    </PatternedBackdrop>
  );
};
