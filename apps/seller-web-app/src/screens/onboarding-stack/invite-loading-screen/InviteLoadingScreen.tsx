import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/shared';
import React, { useEffect } from 'react';
import { ActivityIndicator } from 'react-native-paper';
import {
  dispatch,
  getIsAuthenticated,
  logOut,
  updateIsInvite,
  useAppSelector,
  useLazyGetInviteByTokenQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigation, useRoute } from '@react-navigation/native';
import _ from 'lodash';

export const InviteLoadingScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;

  const token = route.params?.token;

  const [fetch, response] = useLazyGetInviteByTokenQuery();
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {
    if (!_.isUndefined(token)) {
      if (isAuthenticated) {
        dispatch(logOut());
      }
      fetch(token);
      dispatch(updateIsInvite(!_.isEmpty(token)));
    } else {
      // @ts-ignore
      navigation.navigate('login');
    }
  }, [token, isAuthenticated]);

  useEffect(() => {
    if (!response.isUninitialized && !response.isLoading) {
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
