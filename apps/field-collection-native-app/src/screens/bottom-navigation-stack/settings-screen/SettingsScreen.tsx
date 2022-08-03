import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { GradientView } from '@zonofi/field-collection-design-system';
import {
  LogoutCard,
  ProfileInfoCard,
} from '@zonofi/field-collection-settings-stack';

export const SettingsScreen: React.FC<
  BottomNavigationStackNavProps<'SettingsScreen'>
> = () => {
  return (
    <GradientView>
      <ProfileInfoCard />
      <LogoutCard />
    </GradientView>
  );
};
