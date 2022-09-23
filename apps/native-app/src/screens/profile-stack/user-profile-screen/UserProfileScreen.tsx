import { ProfileStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import {
  LinearBackgroundWrapper,
  ToastComponent,
} from '@zonofi/zono-money-design-system';
import { ProfileForm } from '@zonofi/zono-money-profile-stack';
import { Toast } from '@zonofi/zono-money-store';
import { ErrorVariants } from '@zonofi/zono-money-helpers';

export const UserProfileScreen: React.FC<
  ProfileStackNavProps<'UserProfileScreen'>
> = ({ navigation }) => {
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <ProfileForm />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
