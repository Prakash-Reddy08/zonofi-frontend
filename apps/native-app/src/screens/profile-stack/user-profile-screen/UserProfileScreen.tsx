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
  
  const [toast, setToast] = useState<Toast>({
    message: '',
    type: ErrorVariants.SUCCESS,
    canDisplay: false,
    responseStatus: '',
  });

  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <ProfileForm setToast={setToast} />
      </ScrollView>
      {
        <ToastComponent
          bodyText={toast?.message}
          headerText={toast.responseStatus}
          dismiss={() => {
            setToast((toast) => ({
              ...toast,
              canDisplay: false,
            }));
          }}
          trigger={toast.canDisplay}
          variant={toast.type}
        />
      }
    </LinearBackgroundWrapper>
  );
};
