import React, { useEffect, useState } from 'react';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { ALL_ROUTES, colors } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ActivityIndicator } from 'react-native-paper';
import {
  CustomerInviteResponse,
  dispatch,
  getIsAuthenticated,
  logOut,
  updateIsInvite,
  useAppSelector,
  useLazyGetInviteGSTDetailsQuery,
  useSendOTPMutation,
  useAcceptPrincipalInviteMutation,
  useLazyGetWorkspaceQuery,
  authenticate,
  useTrackEventMutation,
  TrackEventType,
  useLazyGetInviteByIdQuery,
  updateCustomerInviteDetails,
  getCustomerInvite,
} from '@zonofi/seller-rtk-store';
import { OnboardingInviteScreen } from './OnboardingInviteDetails';
import { isEmpty, isUndefined } from 'lodash';
import { OnboardingVerifyMobile } from './OnboardingVerifyMobile';
import { OnboardingVerifyEmail } from './OnboardingVerifyEmail';
import { OnboardingMessageLoadingScreen } from './OnboardingMessageLoadingScreen.tsx';
import { OnboardingMergeWorkspaces } from './OnboardingMergeWorkspaces';
import { OnboardingAddMobile } from './OnboardingAddMobile';
import { OnboardingError } from './OnboardingError';

export type screens =
  | 'details'
  | 'error'
  | 'verifyMobile'
  | 'addMobile'
  | 'verifyEmail'
  | 'addEmail'
  | 'mergeWorkspaces'
  | 'loading';

export const OnboardingScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const inviteId = searchParams.getAll('inviteId')[0];
  const navigate = useNavigate();

  const inviteDetails = useAppSelector(getCustomerInvite);
  const [screen, setScreen] = useState<screens>('details');
  const [loadingMessage, setLoadingMessage] = useState('');
  const [loginMobileNumber, setLoginMobileNumber] = useState<string>();
  const [loginEmail, setLoginEmail] = useState<string>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const [sendOtpMobile, sendOtpMobileResponse] = useSendOTPMutation();
  const [sendOtpMobileLogin, sendOtpMobileLoginResponse] = useSendOTPMutation();
  const [sendOtpEmail, sendOtpEmailResponse] = useSendOTPMutation();
  const [sendOtpEmailLogin, sendOtpEmailLoginResponse] = useSendOTPMutation();
  const [fetchInviteDetails, inviteDetailsResponse] =
    useLazyGetInviteByIdQuery();
  const [getWorkspaceByGST, getWorkspaceByGSTResponse] =
    useLazyGetInviteGSTDetailsQuery();
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  const [trackEventAPI] = useTrackEventMutation();

  const isAuthenticated = useAppSelector(getIsAuthenticated);

  const onContactsVerified = (isLogin: boolean) => {
    if (isLogin) {
      setLoadingMessage('Redirecting to dashboard...');
      setScreen('loading');

      acceptPrincipalInvite({
        inviteId: inviteDetails?.inviteId,
        workspaceId:
          getWorkspaceByGSTResponse?.data?.[0]?.invite?.invitedWorkspaceId,
        phoneNumber: getWorkspaceByGSTResponse?.data?.[0]?.invite?.phone,
      });
    } else if (inviteDetails?.inviteDetails?.gstin) {
      getWorkspaceByGST({
        gstNumber: inviteDetails?.inviteDetails?.gstin,
      });
      setLoadingMessage(
        'Verified! Please wait while we validate the details...'
      );
      setScreen('loading');
    }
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

  const onMobileVerified = (isLogin: boolean) => {
    if (isLogin) {
      setLoadingMessage('Redirecting to dashboard...');
      setScreen('loading');

      acceptPrincipalInvite({
        inviteId: inviteDetails?.inviteId,
        workspaceId:
          getWorkspaceByGSTResponse?.data?.[0]?.invite?.invitedWorkspaceId,
      });
    } else if (inviteDetails?.buyer?.email?.length > 0) {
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

  const onMergeSuccess = () => {
    setLoadingMessage('Please Wait. Merging workspaces...');
    setScreen('loading');

    // Check if existing and new mobile are different
    if (
      inviteDetails?.buyer?.phone !==
      getWorkspaceByGSTResponse?.data?.[0]?.invite?.phone
    ) {
      // Verify existing mobile
      setLoadingMessage('Sending OTP to existing mobile number');
      setScreen('loading');
      setLoginMobileNumber(getWorkspaceByGSTResponse?.data?.[0]?.invite?.phone);
      sendOtpMobileLogin({
        authChannel: 'mobile',
        mobile: getWorkspaceByGSTResponse?.data?.[0]?.invite?.phone,
      });
    }
    // Check if existing and new email are different
    else if (
      getWorkspaceByGSTResponse?.data?.[0]?.email &&
      inviteDetails?.buyer?.email !==
        getWorkspaceByGSTResponse?.data?.[0]?.email
    ) {
      // Verify existing email
      setLoadingMessage('Sending OTP to existing email');
      setScreen('loading');
      setLoginEmail(getWorkspaceByGSTResponse?.data?.[0]?.email);
      sendOtpEmailLogin({
        authChannel: 'email',
        email: getWorkspaceByGSTResponse?.data?.[0]?.email,
      });
    } else {
      setLoadingMessage('Redirecting to dashboard...');
      setScreen('loading');
      acceptPrincipalInvite({
        inviteId: inviteDetails?.inviteId,
        workspaceId:
          getWorkspaceByGSTResponse?.data?.[0]?.invite?.invitedWorkspaceId,
      });
    }
  };

  const onError = (errMsg: string) => {
    setErrorMessage(errMsg);
    setScreen('error');
  };

  useEffect(() => {
    if (!isUndefined(inviteId)) {
      if (isAuthenticated) {
        dispatch(logOut());
      }
      fetchInviteDetails({ inviteId });
      dispatch(updateIsInvite(!isEmpty(inviteId)));
    } else {
      navigate('/login');
    }
  }, [inviteId, isAuthenticated]);

  useEffect(() => {
    if (!inviteDetailsResponse?.isLoading && inviteDetailsResponse?.data) {
      dispatch(updateCustomerInviteDetails(inviteDetailsResponse?.data));
    } else if (inviteDetailsResponse?.isError) {
      dispatch(updateIsInvite(false));
      setScreen('error');
      setErrorMessage('Invite link expired!');
    }
  }, [inviteDetailsResponse]);

  useEffect(() => {
    if (sendOtpMobileResponse?.isSuccess && sendOtpMobileResponse?.data) {
      setScreen('verifyMobile');
    } else if (sendOtpMobileResponse?.isError) {
      onError((sendOtpMobileResponse?.error as any)?.data?.message);
    }
  }, [sendOtpMobileResponse]);

  useEffect(() => {
    if (sendOtpEmailResponse?.isSuccess && sendOtpEmailResponse?.data) {
      setScreen('verifyEmail');
    } else if (sendOtpEmailResponse?.isError) {
      onError((sendOtpEmailResponse?.error as any)?.data?.message);
    }
  }, [sendOtpEmailResponse]);

  useEffect(() => {
    if (
      getWorkspaceByGSTResponse?.isSuccess &&
      getWorkspaceByGSTResponse?.data
    ) {
      if (getWorkspaceByGSTResponse?.data?.length !== 0) {
        console.log('workspace exists');
        setScreen('mergeWorkspaces');
      } else {
        console.log('no workspace available');
        trackEventAPI({ eventType: TrackEventType.SIGN_UP });
        navigate('/firmDetails');
      }
    } else if (getWorkspaceByGSTResponse?.isError) {
      onError((getWorkspaceByGSTResponse?.error as any)?.data?.message);
    }
  }, [getWorkspaceByGSTResponse]);

  useEffect(() => {
    if (
      acceptPrincipalInviteResponse?.isSuccess &&
      acceptPrincipalInviteResponse?.data
    ) {
      console.log('invite accepted');
      fetchWorkspaces();
    } else if (acceptPrincipalInviteResponse?.isError) {
      onError((acceptPrincipalInviteResponse?.error as any)?.data?.message);
    }
  }, [acceptPrincipalInviteResponse]);

  useEffect(() => {
    if (
      sendOtpMobileLoginResponse?.isSuccess &&
      sendOtpMobileLoginResponse?.data
    ) {
      setScreen('verifyMobile');
    } else if (sendOtpMobileLoginResponse?.isError) {
      onError((sendOtpMobileLoginResponse?.error as any)?.data?.message);
    }
  }, [sendOtpMobileLoginResponse]);

  useEffect(() => {
    if (
      sendOtpEmailLoginResponse?.isSuccess &&
      sendOtpEmailLoginResponse?.data
    ) {
      setScreen('verifyEmail');
    } else if (sendOtpEmailLoginResponse?.isError) {
      onError((sendOtpEmailLoginResponse?.error as any)?.data?.message);
    }
  }, [sendOtpEmailLoginResponse]);

  useEffect(() => {
    if (workspacesResponse.isSuccess && workspacesResponse.data) {
      if (!isEmpty(workspacesResponse.data)) {
        trackEventAPI({ eventType: TrackEventType.SIGN_UP });
        dispatch(authenticate());
      }
    }
  }, [workspacesResponse]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ALL_ROUTES.HOME_PAGE.path, {
        state: { runTour: true },
      });
    }
  }, [isAuthenticated]);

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
          mobileNumber={
            loginMobileNumber ? loginMobileNumber : inviteDetails?.buyer?.phone
          }
          onMobileVerified={onMobileVerified}
          isLogin={loginMobileNumber ? true : false}
          onError={onError}
        />
      ) : screen === 'addMobile' ? (
        <OnboardingAddMobile />
      ) : screen === 'verifyEmail' ? (
        <OnboardingVerifyEmail
          email={loginEmail ? loginEmail : inviteDetails?.buyer?.email}
          onContactsVerified={onContactsVerified}
          isLogin={loginEmail ? true : false}
          onError={onError}
        />
      ) : screen === 'addEmail' ? (
        <>Add Email</>
      ) : screen === 'mergeWorkspaces' ? (
        <OnboardingMergeWorkspaces
          email={getWorkspaceByGSTResponse?.data?.[0]?.email}
          phone={getWorkspaceByGSTResponse?.data?.[0]?.invite?.phone}
          gstNumber={inviteDetails?.inviteDetails?.gstin}
          inviteId={inviteDetails?.inviteId}
          onMergeSuccess={onMergeSuccess}
          onError={onError}
        />
      ) : screen === 'loading' ? (
        <OnboardingMessageLoadingScreen loadingMessage={loadingMessage} />
      ) : screen === 'error' ? (
        <OnboardingError message={errorMessage} />
      ) : null}
    </PatternedBackdrop>
  );
};
