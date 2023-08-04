import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { WorkspaceSuccessInfo } from '@zonofi/seller-onboarding-stack';
import { useSearchParams } from 'react-router-dom';

export const WorkspaceSuccessScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('workspaceId');

  return (
    <PatternedBackdrop>
      <WorkspaceSuccessInfo workspaceId={workspaceId} />
    </PatternedBackdrop>
  );
};
