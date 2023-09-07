import { TeamMemberInviteAcceptCard } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';

export const TeamMemberAcceptInviteScreen: React.FC = () => {
  return (
    <PatternedBackdrop showFooter={true}>
      <TeamMemberInviteAcceptCard />
    </PatternedBackdrop>
  );
};
