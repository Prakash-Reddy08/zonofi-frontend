import React, { useEffect, useState } from 'react';
import Login from './Login';
import { AlertMessage } from '../AlertMessage';
import {
  authenticate,
  dispatch,
  useLazyGetInvoiceListQuery,
  useLazyGetKycDetailsQuery,
  useLazyGetWorkspaceQuery,
  useSendOTPMutation,
  useVerifyOTPMutation,
  writeSessionData,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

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
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const [getKycDetails, kycResponse] = useLazyGetKycDetailsQuery();
  const [getInvoiceList, invoiceResponse] = useLazyGetInvoiceListQuery();
  const onEditPhoneNumber = () => setOTPForm(false);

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
      if (sendOtpResponse?.data?.loginAttemptsLeftMessage) {
        setLoginAttemptsMessage(
          sendOtpResponse?.data?.loginAttemptsLeftMessage
        );
        setFailedCounts(sendOtpResponse?.data?.attemptsLeft);
        setResendAttemptsCount(sendOtpResponse?.data?.resendAttemptsLeft);
        setErrorMessage('');
        setTimeLeft('');
      }
      if (sendOtpResponse?.data?.otp) {
        setReceivedOTP(sendOtpResponse?.data?.otp);
      }
    }
  }, [sendOtpResponse]);

  const onOTPSubmit = ({ mobile, otp }) => {
    onVerifyOTP({ mobile, otp });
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
        fetchWorkspace();
      }
    }
  }, [verifyOtpResponse]);

  useEffect(() => {
    if (workspaceResponse.isSuccess && workspaceResponse.data) {
      workspaceResponse.data.map((x) => {
        getKycDetails({ workspaceId: x.id, includeStep: true });
        getInvoiceList({
          endDate: `${moment().endOf('year').format('YYYY-MM-DD')} 23:59:59`,
          startDate: `${moment()
            .startOf('year')
            .format('YYYY-MM-DD')} 00:00:00`,
          pageNo: 1,
          pageSize: 1,
          workspaceId: x.id,
        });
      });
      dispatch(authenticate());
    }
  }, [workspaceResponse]);

  const onResendOTP = async (mobile) => {
    await onSendOTP({ mobile });
    // console.log('response', response);
    setLoginType('RESEND');
    if (sendOtpResponse?.isSuccess) {
      if (sendOtpResponse?.data?.otp) {
        setReceivedOTP(sendOtpResponse?.data?.otp);
      }

      if (sendOtpResponse?.data?.loginAttemptsLeftMessage) {
        setLoginAttemptsMessage(
          sendOtpResponse?.data?.loginAttemptsLeftMessage
        );
        setFailedCounts(sendOtpResponse?.data?.attemptsLeft);
        setResendAttemptsCount(sendOtpResponse?.data?.resendAttemptsLeft);
        setErrorMessage('');
        setTimeLeft('');
        if (sendOtpResponse?.data?.resendAttemptsLeft === 0) {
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
