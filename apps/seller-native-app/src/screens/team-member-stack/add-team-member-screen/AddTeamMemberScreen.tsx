import { TeamMemberStackNavProps } from '../../../navigation';
import React from 'react';
import { GradientView } from '@zonofi/shared';
import { TeamMemberInviteForm } from '@zonofi/seller-team-member-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const AddTeamMemberScreen: React.FC<
  TeamMemberStackNavProps<'AddTeamMemberScreen'>
> = ({ navigation }) => {
  const navigateToTeamMembers = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.TEAM_SCREEN);
  };
  return (
    <GradientView style={{ flex: 1, justifyContent: 'space-between' }}>
      <TeamMemberInviteForm navigate={navigateToTeamMembers} />
    </GradientView>
  );
};
