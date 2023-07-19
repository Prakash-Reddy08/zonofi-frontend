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
  useLazyGetInviteByTokenQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';

export const InviteLoadingScreen: React.FC = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const token = searchParams.getAll('token')[0];
  console.log(useSearchParams(), token, 'TOKEN VALUE');
  const navigate = useNavigate();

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
      navigate('/login');
    }
  }, [token, isAuthenticated]);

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
