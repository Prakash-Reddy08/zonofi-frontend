import React, { useEffect, useState } from 'react';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ActivityIndicator } from 'react-native-paper';
import {
  CustomerInviteResponse,
  dispatch,
  getIsAuthenticated,
  logOut,
  updateIsInvite,
  useAppSelector,
  useLazyGetInviteByTokenQuery,
} from '@zonofi/seller-rtk-store';
import { OnboardingInviteScreen } from './OnboardingInviteDetails';
import { isEmpty, isUndefined } from 'lodash';

export const OnboardingScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.getAll('token')[0];
  const navigate = useNavigate();

  const [inviteDetails, setInviteDetails] = useState<CustomerInviteResponse>();
  const [screen, setScreen] = useState(0);
  const [fetchInviteDetails, inviteDetailsResponse] =
    useLazyGetInviteByTokenQuery();
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {
    if (!isUndefined(token)) {
      if (isAuthenticated) {
        dispatch(logOut());
      }
      fetchInviteDetails(token);
      dispatch(updateIsInvite(!isEmpty(token)));
    } else {
      navigate('/login');
    }
  }, [token, isAuthenticated]);

  useEffect(() => {
    if (!inviteDetailsResponse?.isLoading && inviteDetailsResponse?.data) {
      setInviteDetails(inviteDetailsResponse?.data);
    }
  }, [inviteDetailsResponse]);

  console.log('inviteDetails: ', inviteDetails);

  return (
    <PatternedBackdrop>
      {inviteDetailsResponse?.isLoading ? (
        <ActivityIndicator color={colors.steelBlue.color} size={'large'} />
      ) : screen === 0 ? (
        <OnboardingInviteScreen
          inviteDetails={inviteDetails}
          setScreen={setScreen}
        />
      ) : screen === 1 ? (
        <></>
      ) : null}
    </PatternedBackdrop>
  );
};
