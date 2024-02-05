import React, { useEffect, useState } from 'react';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { LoadingSpinner, colors } from '@zonofi/shared';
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
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import { OnboardingInviteScreen } from './OnboardingInviteDetails';
import { isEmpty, isUndefined } from 'lodash';
import { OnboardingExpiredInvite } from './OnboardingExpiredInvite';
import { OnboardingVerifyMobile } from './OnboardingVerifyMobile';
import { OnboardingVerifyEmail } from './OnboardingVerifyEmail';
import { Text, View } from 'react-native';
import { OnboardingMessageLoadingScreen } from './OnboardingMessageLoadingScreen.tsx';

export type screens =
  | 'details'
  | 'expired'
  | 'verifyMobile'
  | 'addMobile'
  | 'verifyEmail'
  | 'addEmail'
  | 'loading';

export const OnboardingScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.getAll('token')[0];
  const navigate = useNavigate();

  const [inviteDetails, setInviteDetails] = useState<CustomerInviteResponse>();
  const [screen, setScreen] = useState<screens>('details');
  const [loadingMessage, setLoadingMessage] = useState('');
  const [fetchInviteDetails, inviteDetailsResponse] =
    useLazyGetInviteByTokenQuery();

  const [sendOtpMobile, sendOtpMobileResponse] = useSendOTPMutation();
  const [sendOtpEmail, sendOtpEmailResponse] = useSendOTPMutation();

  const isAuthenticated = useAppSelector(getIsAuthenticated);

  const onContactsVerified = () => {
    setLoadingMessage('Verified! Navigating to dashboard...');
    setScreen('loading');
  };

  const acceptInvite = () => {
    if (inviteDetails?.buyer?.phone?.length > 3) {
      // Mobile exists
      sendOtpMobile({
        authChannel: 'mobile',
        mobile: inviteDetails?.buyer?.phone,
        inviteId: inviteDetails?.inviteId,
      });
      setLoadingMessage('Verifying mobile number...');
      setScreen('loading');
    } else {
      // No Mobile number in invite
      // Redirect to add mobile
      setScreen('addMobile');
    }
  };

  const onMobileVerified = () => {
    if (inviteDetails?.buyer?.email?.length > 0) {
      // Email exists
      sendOtpEmail({
        authChannel: 'email',
        email: inviteDetails?.buyer?.email,
        inviteId: inviteDetails?.inviteId,
      });
      setLoadingMessage('Mobile Verified. Verifying email...');
      setScreen('loading');
    } else {
      // No email
      // Add email
      setScreen('addEmail');
    }
  };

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
    } else if (inviteDetailsResponse?.isError) {
      dispatch(updateIsInvite(false));
      setScreen('expired');
    }
  }, [inviteDetailsResponse]);

  useEffect(() => {
    if (sendOtpMobileResponse?.isSuccess && sendOtpMobileResponse?.data) {
      setScreen('verifyMobile');
    }
  }, [sendOtpMobileResponse]);

  useEffect(() => {
    if (sendOtpEmailResponse?.isSuccess && sendOtpEmailResponse?.data) {
      setScreen('verifyEmail');
    }
  }, [sendOtpEmailResponse]);

  console.log('inviteDetails: ', inviteDetails);

  return (
    <PatternedBackdrop>
      {inviteDetailsResponse?.isLoading ? (
        <ActivityIndicator color={colors.steelBlue.color} size={'large'} />
      ) : screen === 'details' ? (
        <OnboardingInviteScreen
          inviteDetails={inviteDetails}
          acceptInvite={acceptInvite}
        />
      ) : screen === 'verifyMobile' ? (
        <OnboardingVerifyMobile
          mobileNumber={inviteDetails?.buyer?.phone}
          onMobileVerified={onMobileVerified}
        />
      ) : screen === 'addMobile' ? (
        <>Add Mobile</>
      ) : screen === 'verifyEmail' ? (
        <OnboardingVerifyEmail
          email={inviteDetails?.buyer?.email}
          onContactsVerified={onContactsVerified}
        />
      ) : screen === 'addEmail' ? (
        <>Add Email</>
      ) : screen === 'loading' ? (
        <OnboardingMessageLoadingScreen loadingMessage={loadingMessage} />
      ) : screen === 'expired' ? (
        <OnboardingExpiredInvite />
      ) : null}
    </PatternedBackdrop>
  );
};
