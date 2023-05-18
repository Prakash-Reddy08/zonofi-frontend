import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/shared';
import React, { useEffect } from 'react';
import { ActivityIndicator } from 'react-native-paper';
import { OnboardingStackNavProps } from '../../../navigator';
import { useLazyGetCustomerInviteDetailsQuery } from '@zonofi/seller-rtk-store';

export const InviteLoadingScreen: React.FC<
  OnboardingStackNavProps<'invite'>
> = ({ route, navigation }) => {
  // 0811605a-b595-4df5-b925-9f4829c4b60e

  const inviteId = route.params?.inviteId;
  const [fetch, response] = useLazyGetCustomerInviteDetailsQuery();
  console.log(route, 'route');
  useEffect(() => {
    if (inviteId) {
      fetch({ inviteId: inviteId, includeInviteDetails: true });
    }
  }, [inviteId]);

  useEffect(() => {
    if (response.isSuccess && response.data) {
      navigation.navigate('login');
    }
  }, [response]);

  return (
    <PatternedBackdrop>
      {response.isLoading && (
        <ActivityIndicator color={colors.steelBlue.color} size={'large'} />
      )}
    </PatternedBackdrop>
  );
};
