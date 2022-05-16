import { ProfileStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ProfileForm } from '@zonofi/profile-stack';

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
