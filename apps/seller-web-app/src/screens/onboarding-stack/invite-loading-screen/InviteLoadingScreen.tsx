/* eslint-disable react-hooks/exhaustive-deps */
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
  useLazyGetInviteByIdQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const InviteLoadingScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const inviteId = searchParams.getAll('inviteId')[0];
  const target = searchParams.getAll('target')[0];
  console.log('targettttttttttttt', target);
  const navigate = useNavigate();

  const [fetch, response] = useLazyGetInviteByIdQuery();

  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {
    if (!_.isUndefined(inviteId)) {
      if (isAuthenticated) {
        dispatch(logOut());
      }
      fetch({ inviteId: inviteId });
      dispatch(updateIsInvite(!_.isEmpty(inviteId)));
    } else {
      navigate('/login');
    }
  }, [inviteId, isAuthenticated]);

  useEffect(() => {
    if (!response.isUninitialized && !response.isLoading) {
      navigate('/login');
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
