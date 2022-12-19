//@ts-nocheck
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import {
  userOperations,
  workspacesOperations,
  sessionOperations,
} from '@zonofi/seller-store';
import Login from './Login';
import { AlertMessage } from '../AlertMessage';
import {
  authenticate,
  onAuthSuccess,
  useVerifyOTPMutation,
  store as rtkStore,
  useLazyGetWorkspaceQuery,
  WorkspaceD,
  updateChannels,
} from '@zonofi/seller-rtk-store';
import { useRtkStoreDispatch } from '@zonofi/shared';

const Container = (props) => {
  const [showOTPForm, setOTPForm] = useState(false);
  const [receivedOTP, setReceivedOTP] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [failedCounts, setFailedCounts] = useState(0);
  const [resendAttemptsCount, setResendAttemptsCount] = useState(0);
  const [loginType, setLoginType] = useState('');
  const [loginAttemptsMessage, setLoginAttemptsMessage] = useState('');
  const [verifyUser, verifyUserResponse] = useVerifyOTPMutation();
  const [fetchWorkspace, fetchWorkspaceResponse] = useLazyGetWorkspaceQuery();
  const rtkStoreDispatch = useRtkStoreDispatch();

  const onEditPhoneNumber = () => setOTPForm(false);

  useEffect(() => {}, [failedCounts]);

  const updateChannelsDataInRtkStore = (data: WorkspaceD[]) => {
    data.map(async (workspace) => {
      //defaultChannels
      if (workspace?.channels) {
        await rtkStoreDispatch(updateChannels(workspace.channels));
      }
      //principalChannels
      if (workspace?.principal) {
        workspace?.principal.map(async (principal) => {
          if (principal?.channels) {
            await rtkStoreDispatch(updateChannels(principal.channels));
          }
        });
      }
    });
  };

  // useEffect(() => {
  //   console.log(verifyUserResponse, 'POPI');
  //   if (verifyUserResponse.isSuccess) {
  //     console.log(verifyUserResponse.data, 'REMEMBER');
  //     rtkStoreDispatch(onAuthSuccess(verifyUserResponse.data));
  //   }
  // }, [verifyUserResponse]);

  const onLoginSubmit = async (mobile) => {
    const response = await props.onSendOTP({ mobile });
    console.log('response otp', response);
    props.writeSessionData({
      param: 'isTokenExpired',
      value: false,
    });
    if (response?.payload?.status === 200) {
      // Todo: Set the status in redux, and display OTP form on basis of state
      setOTPForm(true);
      // Set received OTP if QA instance
      // if (envConfig.getConfigValue('ENV') === 'QA')
      if (response?.payload?.data?.loginAttemptsLeftmessage) {
        setLoginAttemptsMessage(
          response?.payload?.data?.loginAttemptsLeftmessage
        );
        setFailedCounts(response?.payload?.data?.attemptsLeft);
        setResendAttemptsCount(response?.payload?.data?.resendAttemptsLeft);
        setErrorMessage('');
        setTimeLeft('');
      }
      if (response?.payload?.data?.message) {
        setErrorMessage(response?.payload?.data?.message);
        setTimeLeft(response?.payload?.data?.timeLeft);
        // setFailedCounts(response?.payload?.data?.attemptsLeft);
      }
      if (response?.payload?.data?.otp) {
        setReceivedOTP(response?.payload?.data?.otp);
      }
    }
  };

  const onOTPSubmit = async ({ mobile, otp }) => {
    const response = await props.onVerifyOTP({ mobile, otp });
    const authResponse = await verifyUser({
      mobile,
      otp,
    }).unwrap();
    rtkStoreDispatch(onAuthSuccess(authResponse));
    const workspaceResponse = await fetchWorkspace().unwrap();
    updateChannelsDataInRtkStore(workspaceResponse);

    console.log('onOTPSubmit', rtkStore.getState(), 'YES', response);
    console.log(response, 'responseresponseresponse');
    if (authResponse) {
      if (response?.alertMessage) {
        AlertMessage('INCORRECT OTP', response?.data?.alertMessage);
      }

      if (response?.loginAttemptsLeftmessage) {
        setLoginAttemptsMessage(response?.loginAttemptsLeftmessage);
        setFailedCounts(response?.attemptsLeft);
        setTimeLeft('');
        setResendAttemptsCount(0);
      }

      if (response?.message) {
        setErrorMessage(response?.message);
        setTimeLeft(response?.timeLeft);
        setFailedCounts(response?.attemptsLeft);
      }
    }
  };

  const onResendOTP = async (mobile) => {
    const response = await props.onSendOTP({ mobile, loginType: 'RESEND' });
    console.log('response', response);
    setLoginType('RESEND');
    if (response?.payload?.status === 200) {
      if (response?.payload?.data?.otp) {
        setReceivedOTP(response?.payload?.data?.otp);
      }

      if (response?.payload?.data?.loginAttemptsLeftmessage) {
        setLoginAttemptsMessage(
          response?.payload?.data?.loginAttemptsLeftmessage
        );
        setFailedCounts(response?.payload?.data?.attemptsLeft);
        setResendAttemptsCount(response?.payload?.data?.resendAttemptsLeft);
        setErrorMessage('');
        setTimeLeft('');
      }

      if (response?.payload?.data?.message) {
        if (response?.payload?.data?.resendAttemptsLeft === 0) {
          setLoginType('');
        }
        setErrorMessage(response?.payload?.data?.message);
        setTimeLeft(response?.payload?.data?.timeLeft);
        // setFailedCounts(response?.payload?.data?.attemptsLeft);
      }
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
      isLoading={props.isLoading}
      timeLeft={timeLeft}
      failedCounts={failedCounts}
      loginType={loginType}
      loginAttemptsMessage={loginAttemptsMessage}
      resendAttemptsCount={resendAttemptsCount}
    />
  );
};

interface ActionProps {
  onSendOTP: Function;
  onVerifyOTP: Function;
}

interface StateProps {
  isLoading: Boolean;
  workSpacesPresentInStore: boolean;
}

const mapStateToProps = ({ usersData }) => {
  const userState = usersData?.users;
  //@ts-ignore
  const workSpacesPresentInStore = !!workspacesOperations.getWorkspacesCount();

  return {
    isLoading: userState?.isLoading,
    workSpacesPresentInStore,
  } as StateProps;
};

const mapDispatchToProps = {
  onSendOTP: userOperations.onSendOTP,
  onVerifyOTP: userOperations.onVerifyOTP,
  writeSessionData: sessionOperations.writeSessionData,
} as ActionProps;

export default connect(mapStateToProps, mapDispatchToProps)(Container);
