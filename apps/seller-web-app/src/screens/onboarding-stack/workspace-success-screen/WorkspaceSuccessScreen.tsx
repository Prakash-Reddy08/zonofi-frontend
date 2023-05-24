import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { WorkspaceSuccessInfo } from '@zonofi/seller-onboarding-stack';
import { useRoute } from '@react-navigation/native';

export const WorkspaceSuccessScreen: React.FC = () => {
  const route = useRoute() as any;

  return (
    <PatternedBackdrop>
      <WorkspaceSuccessInfo workspaceId={route?.params?.workspaceId} />
    </PatternedBackdrop>
  );
};
