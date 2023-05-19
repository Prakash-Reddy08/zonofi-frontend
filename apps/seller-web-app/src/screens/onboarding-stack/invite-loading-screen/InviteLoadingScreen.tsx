import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/shared';
import React, { useEffect } from 'react';
import { ActivityIndicator } from 'react-native-paper';
import {
  dispatch,
  updateIsInvite,
  useLazyGetCustomerInviteDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigation, useRoute } from '@react-navigation/native';
import _ from 'lodash';

export const InviteLoadingScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;

  const inviteId = route.params?.inviteId;

  const [fetch, response] = useLazyGetCustomerInviteDetailsQuery();

  useEffect(() => {
    if (!_.isUndefined(inviteId)) {
      fetch({ inviteId: inviteId, includeInviteDetails: true });
      dispatch(updateIsInvite(!_.isEmpty(inviteId)));
    } else {
      // @ts-ignore
      navigation.navigate('login');
    }
  }, [inviteId]);

  useEffect(() => {
    if (response.isSuccess && response.data) {
      // @ts-ignore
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
