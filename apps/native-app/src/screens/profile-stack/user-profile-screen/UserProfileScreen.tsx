import { ProfileStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { LinearBackgroundWrapper, ToastComponent } from '@zonofi/design-system';
import { ProfileForm } from '@zonofi/profile-stack';
import { Toast } from '@zonofi/store';
import { ErrorVariants } from '@zonofi/helpers';

export const UserProfileScreen: React.FC<
  ProfileStackNavProps<'UserProfileScreen'>
> = ({ navigation }) => {
  
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <ProfileForm  />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
