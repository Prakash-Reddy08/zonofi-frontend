import React, { useEffect, useState } from 'react';
import Login from './Login';
import { AlertMessage } from '../AlertMessage';
import {
  authenticate,
  dispatch,
  getIsAuthenticated,
  useAppSelector,
  useLazyGetInvoiceListQuery,
  useLazyGetKycDetailsQuery,
  useLazyGetPrincipalInviteQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetWorkspaceQuery,
  useSendOTPMutation,
  useVerifyOTPMutation,
  writeSessionData,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';

const Container = () => {
  const [showOTPForm, setOTPForm] = useState(false);
  const [receivedOTP, setReceivedOTP] = useState<number>();
  const [errorMessage, setErrorMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [failedCounts, setFailedCounts] = useState(0);
  const [resendAttemptsCount, setResendAttemptsCount] = useState(0);
  const [loginType, setLoginType] = useState('');
  const [loginAttemptsMessage, setLoginAttemptsMessage] = useState('');
  const [onSendOTP, sendOtpResponse] = useSendOTPMutation();
  const [onVerifyOTP, verifyOtpResponse] = useVerifyOTPMutation();
  const [fetchTeamInvites, teamInvites] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvites, principalInvites] =
    useLazyGetPrincipalInviteQuery();
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const [getKycDetails] = useLazyGetKycDetailsQuery();
  const [getInvoiceList] = useLazyGetInvoiceListQuery();
  const onEditPhoneNumber = () => setOTPForm(false);

  const navigate = useNavigate();
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {}, [failedCounts]);

  const onLoginSubmit = (mobile) => {
    onSendOTP({ mobile });
    dispatch(
      writeSessionData({
        param: 'isTokenExpired',
        value: false,
      })
    );
  };

  useEffect(() => {
    if (sendOtpResponse.isSuccess) {
      // Todo: Set the status in redux, and display OTP form on basis of state
      setOTPForm(true);
      // Set received OTP if QA instance
      if (sendOtpResponse?.data?.mobile?.message) {
        setLoginAttemptsMessage(sendOtpResponse?.data?.mobile?.message);
        setFailedCounts(sendOtpResponse?.data?.mobile?.attemptsLeft);
        setResendAttemptsCount(
          sendOtpResponse?.data?.mobile?.resendAttemptsLeft
        );
        setErrorMessage('');
        setTimeLeft('');
      }
      if (sendOtpResponse?.data?.mobile?.otp) {
        setReceivedOTP(sendOtpResponse?.data?.mobile?.otp);
      }
    }
  }, [sendOtpResponse]);

  const onOTPSubmit = ({ mobile, otp }) => {
    onVerifyOTP({ mobile, otp, mfaStatus: false });
  };

  useEffect(() => {
    if (verifyOtpResponse?.isSuccess) {
      if (verifyOtpResponse?.data?.alertMessage) {
        AlertMessage('INCORRECT OTP', verifyOtpResponse?.data?.alertMessage);
        setErrorMessage(verifyOtpResponse?.data?.alertMessage);
        setFailedCounts(verifyOtpResponse?.data?.attemptsLeft);
      }
      if (verifyOtpResponse?.data?.loginAttemptsLeftmessage) {
        setLoginAttemptsMessage(
          verifyOtpResponse?.data?.loginAttemptsLeftmessage
        );
        setFailedCounts(verifyOtpResponse?.data?.attemptsLeft);
        setTimeLeft('');
        setResendAttemptsCount(0);
      }
      if (verifyOtpResponse?.data?.token) {
        fetchTeamInvites();
        fetchPrincipalInvites();
        fetchWorkspace();
      }
    }
  }, [verifyOtpResponse]);

  useEffect(() => {
    if (
      teamInvites.isSuccess &&
      principalInvites.isSuccess &&
      workspaceResponse.isSuccess &&
      workspaceResponse.data
    ) {
      if (!_.isEmpty(workspaceResponse.data)) {
        workspaceResponse.data.map(async (x) => {
          await getKycDetails({ workspaceId: x.id, includeStep: true });
          await getInvoiceList({
            endDate: `${moment().endOf('year').format('YYYY-MM-DD')} 23:59:59`,
            startDate: `${moment()
              .startOf('year')
              .format('YYYY-MM-DD')} 00:00:00`,
            pageNo: 1,
            pageSize: 1,
            workspaceId: x.id,
          });
        });
      }
      dispatch(
        writeSessionData({
          param: 'isOnBoardingSuccess',
          value: true,
        })
      );
      dispatch(authenticate());
    }
  }, [workspaceResponse, principalInvites, teamInvites]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, [isAuthenticated]);

  const onResendOTP = async (mobile) => {
    await onSendOTP({ mobile });
    // console.log('response', response);
    setLoginType('RESEND');
    if (sendOtpResponse?.isSuccess) {
      if (sendOtpResponse?.data?.mobile?.otp) {
        setReceivedOTP(sendOtpResponse?.data?.mobile?.otp);
      }

      if (sendOtpResponse?.data?.mobile?.message) {
        setLoginAttemptsMessage(sendOtpResponse?.data?.mobile?.message);
        setFailedCounts(sendOtpResponse?.data?.mobile?.attemptsLeft);
        setResendAttemptsCount(
          sendOtpResponse?.data?.mobile?.resendAttemptsLeft
        );
        setErrorMessage('');
        setTimeLeft('');
        if (sendOtpResponse?.data?.mobile?.resendAttemptsLeft === 0) {
          setLoginType('');
        }
      }

      // if (sendOtpResponse?.data?.message) {
      //   setErrorMessage(sendOtpResponse?.data?.message);
      //   setTimeLeft(sendOtpResponse?.data?.timeLeft);
      //   // setFailedCounts(sendOtpResponse?.data?.attemptsLeft);
      // }
    }
  };

  return (
    <Login
      onLoginSubmit={onLoginSubmit}
      onOTPSubmit={onOTPSubmit}
      onEditPhoneNumber={onEditPhoneNumber}
      showOTPForm={showOTPForm}
      onResendOTP={onResendOTP}
      errorMessage={errorMessage}
      receivedOTP={receivedOTP}
      timeLeft={timeLeft}
      failedCounts={failedCounts}
      loginType={loginType}
      loginAttemptsMessage={loginAttemptsMessage}
      resendAttemptsCount={resendAttemptsCount}
    />
  );
};

export default Container;
