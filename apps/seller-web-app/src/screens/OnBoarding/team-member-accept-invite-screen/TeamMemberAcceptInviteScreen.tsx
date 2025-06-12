import { TeamMemberInviteAcceptCard } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { useLocation } from 'react-router-dom';

export const TeamMemberAcceptInviteScreen: React.FC = () => {
  const location = useLocation();
  return (
    <PatternedBackdrop showFooter={true}>
      <TeamMemberInviteAcceptCard
        inviteDetails={location.state?.inviteDetails}
      />
    </PatternedBackdrop>
  );
};
