import {
  // Auth Slice
  authenticate,
  getEmailOtp,
  getIsAuthenticated,
  getOtp,
  getUserData,
  logOut,

  // Auth API
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLazyGetUserPermissionsQuery,
  useGetMappedWorkspacesForSupportUserMutation,

  // Store
  dispatch,
  useAppSelector,

  // Onboarding
  SignUpStepEnum,

  // Config
  useCreateConfigSettingsMutation,
  useLazyGetConfigDetailsQuery,

  // Workspace
  useLazyGetWorkspaceQuery,
  getWorkspaceId,
  JTBDEventType,
  onAuthSuccess,
  User,
} from '@zonofi/seller-rtk-store';

import { SellerDetails } from '@zonofi/zo-types';

import {
  ALL_ROUTES,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
} from '@zonofi/shared/routes/routes';
// import { finService } from '@zonofi/shared/finService'
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import moment from 'moment';
import _ from 'lodash';
import { useEventTracking } from '../use-track-event/use-track-event';
import { AGENT_SETUP_ROUTE } from '../navigation';

export const useSignUpNow = ({
  onOtpVerified,
  onUpdateValue,
  sellerDetails,
}: {
  onOtpVerified: () => void;
  onUpdateValue: (key: string, value: string | boolean) => void;
  sellerDetails: SellerDetails;
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const step = searchParams.get('step');
  const encodedAuthData = searchParams.get('data');

  const otpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const location = useLocation();
  const [isLoginScreen, setIsLoginScreen] = useState<boolean>(
    location.pathname === '/login'
  );
  const [getOrderConfigDetails] = useLazyGetConfigDetailsQuery();
  const [getUserPermissions, getUserPermissionsResponse] =
    useLazyGetUserPermissionsQuery();
  // const loggedInUserType = useGetLoggedInUserType();

  const mobileOtpFromStore = useAppSelector(getOtp);

  const [loginVal, setLoginVal] = useState<string>();
  const [otpToLogin, setOtpToLogin] = useState<string>('');
  const [showOtpInput, setShowOtpInput] = useState<boolean>(false);
  const [inputErrors, setInputErrors] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });

  const [sendOtpAPI, sendOtpAPIResponse] = useSendOTPMutation();
  const [verifyOtpAPI, verifyOtpAPIResponse] = useVerifyOTPMutation();
  const [resendOtp, resendOTPResponse] = useResendOTPMutation();
  const [createConfigSettings] = useCreateConfigSettingsMutation();
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();

  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [timer, setTimer] = useState<number>(120);
  const [resendEnabled, setResendEnabled] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };
  const validateInput = (val: string): boolean => {
    const isValidEmail = (email: string): boolean => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    if (sellerDetails.isEmail) {
      const isValid = isValidEmail(val);
      setInputErrors({
        isError: !isValid,
        errorMsg: isValid ? '' : 'Invalid Email Id',
      });
      return isValid;
    } else {
      const isValid = val?.length === 10;
      setInputErrors({
        isError: !isValid,
        errorMsg: isValid ? '' : 'Invalid Mobile Number',
      });
      return isValid;
    }
  };

  const onGenerateOtp = useCallback(() => {
    const isValid = validateInput(loginVal || '');
    let payload = {};
    if (sellerDetails.isEmail) {
      payload = {
        authChannel: 'email',
        email: loginVal,
        isSelfOnboarding: !isLoginScreen ? true : false,
      };
    } else {
      payload = {
        authChannel: 'mobile',
        mobile: `091${loginVal}`,
        isSelfOnboarding: !isLoginScreen ? true : false,
      };
    }
    if (isValid) {
      // finService.trackEvent( isLoginScreen ? 'login-get-otp' : 'signup-get-otp', {
      //   user_id: userData?.id,
      //   email: userData?.email,
      //   name: userData?.firstName + ' ' + userData?.lastName,
      //   sellerWorkspaceId: workspaceId,
      // });
      sendOtpAPI({ ...payload });
    }
  }, [loginVal, sellerDetails.isEmail, isLoginScreen]);

  const onVerifyOtp = useCallback(() => {
    if (sellerDetails.isEmail) {
      verifyOtpAPI({
        authChannel: 'email',
        email: loginVal,
        otp: otpToLogin,
        mfaStatus: false,
      });
    } else {
      verifyOtpAPI({
        authChannel: 'mobile',
        mobile: `091${loginVal}`,
        otp: otpToLogin,
        mfaStatus: false,
      });
    }
    // finService.trackEvent( isLoginScreen ? 'login-verify-otp' : 'signup-verify-otp', {
    //   user_id: userData?.id,
    //   email: userData?.email,
    //   name: userData?.firstName + ' ' + userData?.lastName,
    //   sellerWorkspaceId: workspaceId,
    // });
  }, [loginVal, otpToLogin, sellerDetails.isEmail]);

  const resendOTPInput = () => {
    !sellerDetails.isEmail
      ? resendOtp({ authChannel: 'mobile', mobile: `091${loginVal}` })
      : resendOtp({ authChannel: 'email', email: loginVal });
    setOtpToLogin('');
    setErrorMessage('');
    setTimer(120);
  };

  useEffect(() => {
    onUpdateValue('isEmail', isNaN(Number(loginVal?.[0])));
  }, [loginVal]);

  useEffect(() => {
    if (step === SignUpStepEnum.OTP) {
      setShowOtpInput(true);
    } else {
      setShowOtpInput(false);
    }
  }, [step]);

  useEffect(() => {
    if (sendOtpAPIResponse.isSuccess) {
      if (sellerDetails.isEmail) {
        if (sendOtpAPIResponse?.data?.email?.resendAttemptsLeft > 0) {
          navigate('/verifyOtp');
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.email?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.email?.message);
        } else if (sendOtpAPIResponse?.data?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.message);
        }
      } else if (!sellerDetails.isEmail) {
        if (sendOtpAPIResponse?.data?.mobile?.resendAttemptsLeft > 0) {
          navigate('/verifyOtp');
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.mobile?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.mobile?.message);
        } else if (sendOtpAPIResponse?.data?.message) {
          setInputErrors({
            isError: true,
            errorMsg: sendOtpAPIResponse?.data?.message,
          });
        }
      }
    }
  }, [sendOtpAPIResponse]);

  const { trackEvent } = useEventTracking();

  useEffect(() => {
    if (encodedAuthData) {
      const decodedData = JSON.parse(atob(encodedAuthData));
      dispatch(onAuthSuccess(decodedData));
      dispatch(authenticate());
    } else if (verifyOtpAPIResponse?.isSuccess) {
      if (verifyOtpAPIResponse?.data?.alertMessage) {
        setErrorMessage(verifyOtpAPIResponse?.data?.alertMessage || '');
      } else if (!isLoginScreen) {
        if (!sellerDetails.isEmail) {
          onUpdateValue('phoneNumber', loginVal || '');
        } else {
          onUpdateValue('emailId', loginVal || '');
        }
        const encodedData = btoa(JSON.stringify(verifyOtpAPIResponse?.data));
        localStorage.setItem('encodedData', encodedData);
        trackEvent(JTBDEventType.SIGNUP_VERIFY_OTP, {
          user_id: userData?.id,
          email: userData?.email,
          name: userData?.firstName + ' ' + userData?.lastName,
          sellerWorkspaceId: workspaceId,
          phoneNumber: userData?.mobile,
        });
        onOtpVerified();
      } else if (isLoginScreen) {
        // Encrypt sensitive data before redirect
        const dataToTransfer = verifyOtpAPIResponse?.data;
        dispatch(onAuthSuccess(dataToTransfer));

        // Simple base64 encoding (use proper encryption in production)
        const encodedData = btoa(JSON.stringify(dataToTransfer));

        // Store in localStorage for access in different flows
        localStorage.setItem('authData', encodedData);
        let baseUrl = getConfigValue('APP_ENDPOINT');
        if (baseUrl.endsWith('/')) {
          baseUrl = baseUrl.slice(0, -1);
        }
        console.log('baseUrl: ', baseUrl);
        // window.location.href = `${baseUrl}/authenticate?data=${encodedData}`;
        dispatch(authenticate());
        navigate(AGENT_SETUP_ROUTE.path);
      }
    }
  }, [verifyOtpAPIResponse, encodedAuthData]);

  // const getInvites = () => {
  //   fetchTeamInvites()
  //     .unwrap()
  //     .then((response) => {
  //       if (response && !_.isEmpty(response)) {
  //         navigateToTeamInviteAccept &&
  //           navigateToTeamInviteAccept(response?.[0]);
  //       } else {
  //         getPrincipalInvites();
  //       }
  //     })
  //     .catch(() => {
  //       getPrincipalInvites();
  //     });
  // };

  useEffect(() => {
    if (workspacesResponse.isSuccess && workspacesResponse.data) {
      if (!_.isEmpty(workspacesResponse.data)) {
        dispatch(authenticate());
        navigate(ALL_ROUTES.HOME_PAGE.path);
        // if (
        //   fromURL &&
        //   fromURL !== '/' &&
        //   verifyUserResponse.data &&
        //   !['support', 'admin'].includes(verifyUserResponse.data.role)
        // ) {
        //   console.log('here');
        //   navigateFunction(fromURL);
        // } else {
        //   console.log('number: ', value);
        //   if (TourEnabledLogins.includes(value)) {
        //     console.log('run tour');
        //     navigateFunction(ALL_ROUTES.HOME_PAGE.path, {
        //       state: { runTour: true },
        //     });
        //   } else {
        //     navigateFunction(ALL_ROUTES.HOME_PAGE.path);
        //   }
        // }
      } else {
        // getInvites();
      }
    }
  }, [workspacesResponse]);

  useEffect(() => {
    if (sellerDetails.isEmail) {
      setOtpToLogin(emailOtpFromStore);
    } else {
      setOtpToLogin(otpFromStore);
    }
  }, [otpFromStore, emailOtpFromStore]);
  useEffect(() => {
    if (showOtpInput) {
      setErrorMessage('');
    }
  }, [showOtpInput]);
  useEffect(() => {
    if (!showOtpInput) {
      return () => {};
    }
    let interval: NodeJS.Timeout | null = null;
    if (timer > 0 && !resendEnabled) {
      //@ts-ignore
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendEnabled(true);
      setOtpToLogin('');
      if (interval) {
        clearInterval(interval);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer, resendEnabled, showOtpInput]);
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        if (showOtpInput) {
          onVerifyOtp();
        } else {
          onGenerateOtp();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onGenerateOtp, onVerifyOtp, showOtpInput]);
  useEffect(() => {
    if (location.pathname === '/login') {
      setIsLoginScreen(true);
    }
  }, [location]);

  useEffect(() => {
    if (resendOTPResponse.isSuccess && resendOTPResponse.data) {
      if (resendOTPResponse?.data?.sendOtp) {
        setOtpToLogin(resendOTPResponse?.data?.otp?.toString());
        setResendEnabled(false);
      } else {
        const resendAttemptsLeft = resendOTPResponse?.data?.resendAttemptsLeft;
        const message = resendOTPResponse?.data?.message;
        const timeLeft = resendOTPResponse?.data?.timeLeft;
        const uom = resendOTPResponse?.data?.uom;
        if (message) {
          if (resendAttemptsLeft === 0 && timeLeft) {
            setErrorMessage(message);
            setOtpToLogin('');
            setResendEnabled(false);
            setTimer(timeLeft);
            // setTimeLeft({ time: timeLeft, uom: uom });
          }
        }
      }
    } else if (resendOTPResponse.isError) {
      console.log('resendOTPResponse: ', resendOTPResponse);
      //@ts-ignore
      if (resendOTPResponse?.error?.status === 404) {
        !sellerDetails.isEmail
          ? sendOtpAPI({ authChannel: 'mobile', mobile: `091${loginVal}` })
          : sendOtpAPI({ authChannel: 'email', email: loginVal });
      } else {
        //@ts-ignore
        setErrorMessage(resendOTPResponse?.error?.data?.message);
      }
    }
    // handleOTPResponse(resendOTPResponse);
  }, [resendOTPResponse]);

  useEffect(() => {
    if (sellerDetails.phoneNumber || sellerDetails.emailId) {
      setShowOtpInput(true);
    }
  }, [sellerDetails.isEmail, sellerDetails.phoneNumber, sellerDetails.emailId]);

  useEffect(() => {
    if (sellerDetails.phoneNumber) {
      setShowOtpInput(true);
      setLoginVal(sellerDetails.phoneNumber.replace('091', ''));
      onUpdateValue?.('isEmail', false);
    } else if (sellerDetails?.emailId) {
      setShowOtpInput(true);
      setLoginVal(sellerDetails.emailId);
      onUpdateValue?.('isEmail', true);
    }
  }, []);

  return {
    loginVal,
    setLoginVal,
    otpToLogin,
    setOtpToLogin,
    isEmail: sellerDetails.isEmail,
    onGenerateOtp,
    sendOtpAPIResponse,
    showOtpInput,
    setShowOtpInput,
    onVerifyOtp,
    verifyOtpAPIResponse,
    timer,
    formatTime,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
    setInputErrors,
    isLoginScreen,
    setIsLoginScreen,
  };
};
