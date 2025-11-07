import { getAgentFlowProgress } from './../../../../../tour-stack/src/lib/firebase-controller';
import {
  authenticate,
  ConfigModule,
  dispatch,
  getEmailOtp,
  getIsAuthenticated,
  getOtp,
  Hierarchy,
  logOut,
  OrderSplitBy,
  SellerDetails,
  SignUpStepEnum,
  updateLoginTime,
  updateUserInviteId,
  updateUserRoles,
  useAppSelector,
  useCreateConfigSettingsMutation,
  useGetMappedWorkspacesForSupportUserMutation,
  useLazyGetConfigDetailsQuery,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useGetLoggedInUserType,
  useLazyGetAllAssignedCustomersQuery,
  getUserData,
  getWorkspaceId,
  useLazyGetTeamInviteQuery,
  TeamInvite,
  getAgentDataFromFirebase,
  AgentFlowOptIn,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
} from '@zonofi/shared';
import { finService } from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import moment from 'moment';
import _ from 'lodash';
import { CountryObject } from '@zonofi/i18n';
import { isPhoneNumberValid } from '@zonofi/common';

type SendOTPRequest =
  | { authChannel: 'email'; email: string }
  | { authChannel: 'mobile'; mobile: string };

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
  const otpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const location = useLocation();
  const isLoginScreen = location.pathname === '/login';
  const [getOrderConfigDetails] = useLazyGetConfigDetailsQuery();
  const [getUserPermissions, getUserPermissionsResponse] =
    useLazyGetUserPermissionsQuery();
  const loggedInUserType = useGetLoggedInUserType();
  const navigateToFunction = useNavigate();

  const mobileOtpFromStore = useAppSelector(getOtp);

  const [firebaseLoading, setFirebaseLoading] = useState(true);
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
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>({
    name: 'India',
    flag: '🇮🇳',
    code: 'IN',
    dial_code: '+91',
    currency_code: 'INR',
    time_zones: ['Asia/Kolkata'],
  });
  const [countryDrawerOpen, setCountryDrawerOpen] = useState<boolean>(false);
  const mobileInputRef = useRef(null);

  const [sendOtpAPI, sendOtpAPIResponse] = useSendOTPMutation();
  const [verifyOtpAPI, verifyOtpAPIResponse] = useVerifyOTPMutation();
  const [resendOtp, resendOTPResponse] = useResendOTPMutation();
  const [createConfigSettings] = useCreateConfigSettingsMutation();
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  const [getAllAssignedCustomers, getAllAssignedCustomersResponse] =
    useLazyGetAllAssignedCustomersQuery();
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const agentDataFromFirebase = useAppSelector(getAgentDataFromFirebase);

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

    // Only allow email validation on login screen
    if (sellerDetails.isEmail && isLoginScreen) {
      const isValid = isValidEmail(val);
      setInputErrors({
        isError: !isValid,
        errorMsg: isValid ? '' : 'Invalid Email Id',
      });
      return isValid;
    } else {
      // For non-login screens, only allow mobile numbers
      const isNumeric = /^\d+$/.test(val);
      const isValid =
        isNumeric && isPhoneNumberValid(val, selectedCountry?.code);

      setInputErrors({
        isError: !isValid,
        errorMsg: !isNumeric
          ? 'Only numbers allowed'
          : !isValid
          ? 'Invalid Mobile Number'
          : '',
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
        doCreateUser: !isLoginScreen ? true : false,
      };
    } else {
      payload = {
        authChannel: 'mobile',
        mobile: `${selectedCountry?.dial_code}${loginVal}`,
        doCreateUser: !isLoginScreen ? true : false,
      };
    }
    if (isValid) {
      // finService.trackEvent(
      //   isLoginScreen ? 'login-get-otp' : 'signup-get-otp',
      //   {
      //     user_id: userData?.id,
      //     email: userData?.email,
      //     name: userData?.firstName + ' ' + userData?.lastName,
      //     sellerWorkspaceId: workspaceId,
      //   }
      // );
      sendOtpAPI({ ...payload });
    }
  }, [loginVal, sellerDetails.isEmail, isLoginScreen, selectedCountry]);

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
        mobile: `${selectedCountry?.dial_code}${loginVal}`,
        otp: otpToLogin,
        mfaStatus: false,
      });
    }
  }, [loginVal, otpToLogin]);
  const resendOTPInput = () => {
    !sellerDetails.isEmail
      ? resendOtp({
          authChannel: 'mobile',
          mobile: `${selectedCountry?.dial_code}${loginVal}`,
        })
      : resendOtp({ authChannel: 'email', email: loginVal });
    setOtpToLogin('');
    setErrorMessage('');
    setTimer(120);
  };

  const openCountriesDrawer = () => {
    setCountryDrawerOpen(true);
  };

  const closeCountriesDrawer = () => {
    setCountryDrawerOpen(false);
  };

  useEffect(() => {
    // Determine if input is email based on content
    if (!loginVal) {
      onUpdateValue('isEmail', false); // Default to mobile when empty
      return;
    }

    // More responsive logic for switching between input types
    const hasAtSymbol = loginVal.includes('@');
    const startsWithLetter = /^[a-zA-Z]/.test(loginVal);
    const isPurelyNumeric = /^\d+$/.test(loginVal);
    const hasNonNumericChars = /[^0-9]/.test(loginVal);

    // If it has @ symbol or starts with a letter, treat as email
    // If it's purely numeric, treat as mobile
    // If it has mixed characters but no @, default to mobile
    const isEmailInput =
      hasAtSymbol || (startsWithLetter && hasNonNumericChars);

    onUpdateValue('isEmail', Boolean(isEmailInput));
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
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.mobile?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.mobile?.message);
        } else if (sendOtpAPIResponse?.data?.message) {
          if (
            sendOtpAPIResponse?.data?.message === 'Requested user not found'
          ) {
            setInputErrors({
              isError: true,
              errorMsg: 'User not found',
            });
          } else {
            setInputErrors({
              isError: true,
              errorMsg: sendOtpAPIResponse?.data?.message,
            });
          }
        }
      } else {
        navigate(`/signup?step=${SignUpStepEnum.OTP}`, {
          replace: false,
        });
      }
    } else if (sendOtpAPIResponse.isError) {
      //@ts-ignore
      sendOtpAPIResponse?.error?.data?.message &&
        setInputErrors({
          isError: true,
          //@ts-ignore
          errorMsg: sendOtpAPIResponse?.error?.data?.message,
        });
    }
  }, [sendOtpAPIResponse]);

  useEffect(() => {
    if (verifyOtpAPIResponse?.isSuccess) {
      console.log(
        'verifyOtpAPIResponse: ',
        verifyOtpAPIResponse,
        isLoginScreen
      );
      finService.trackEvent(
        isLoginScreen ? 'login-verify-otp' : 'signup-verify-otp',
        {
          user_id: userData?.id,
          email: userData?.email,
          name: userData?.firstName + ' ' + userData?.lastName,
          sellerWorkspaceId: workspaceId,
        }
      );

      const encodedAuthData = btoa(JSON.stringify(verifyOtpAPIResponse?.data));
      localStorage.setItem('encodedAuthData', encodedAuthData);

      if (verifyOtpAPIResponse?.data?.alertMessage) {
        setErrorMessage(verifyOtpAPIResponse?.data?.alertMessage || '');
      } else if (isLoginScreen) {
        // Update user invite Id
        dispatch(
          updateUserInviteId(verifyOtpAPIResponse?.data?.inviteId ?? '')
        );
        // Update user roles
        !_.isEmpty(verifyOtpAPIResponse?.data?.workspaceRoles) &&
          dispatch(
            updateUserRoles(verifyOtpAPIResponse?.data?.workspaceRoles ?? [])
          );
        dispatch(updateLoginTime(moment().valueOf()));

        getOrderConfigDetails({
          workspaceId: verifyOtpAPIResponse?.data?.workspaceId ?? '',
          module: ConfigModule.ORDER,
          rollback: false,
        })
          ?.unwrap()
          ?.then((res) => {
            const isOrderSplitByIncludes = Object.keys(
              res?.config ?? {}
            )?.includes('orderSplitBy');
            const cfaApprovalRequiredIncludes = Object.keys(
              res?.config ?? {}
            )?.includes('cfaApprovalRequired');

            if (!isOrderSplitByIncludes || !cfaApprovalRequiredIncludes) {
              createConfigSettings({
                //@ts-ignore
                config: {
                  ...(!isOrderSplitByIncludes
                    ? { orderSplitBy: OrderSplitBy.cfa }
                    : {}),
                  ...(!cfaApprovalRequiredIncludes
                    ? { cfaApprovalRequired: 'true' }
                    : {}),
                },
                module: ConfigModule.ORDER,
                hierarchy: Hierarchy.WORKSPACE,
                workspaceId: verifyOtpAPIResponse?.data?.workspaceId ?? '',
              });
            }
          });

        // if (mfaStatus) {
        //   // MFA is enabled, second channel not added, go to add channel
        //   navigateFunction('/add-mfa-channel', {
        //     state: {
        //       isMobile: isMobile,
        //       availableContact: value,
        //       fromURL: fromURL,
        //       mfaStatus: mfaStatus,
        //       isPhoneAvailable: isPhoneAvailable,
        //       isEmailAvailable: isEmailAvailable,
        //     },
        //   });
        // } else
        // if (!isMobile && !customerMobile) {
        //   navigateToAddMobile && navigateToAddMobile(value);
        // } else
        if (verifyOtpAPIResponse?.data?.role === 'support') {
          getMappedWorkspacesForSupportUser({
            supportUserId: verifyOtpAPIResponse?.data?.id,
          });
          dispatch(authenticate());
          navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
        } else if (verifyOtpAPIResponse?.data?.role === 'admin') {
          dispatch(authenticate());
          navigate(SUPER_ADMIN_ROUTES.ROLES_LIST);
        } else {
          if (
            !['support', 'admin'].includes(verifyOtpAPIResponse?.data?.role)
          ) {
            getUserPermissions()?.then((res) => {
              fetchWorkspaces();
            });
          }
          if (loggedInUserType === 'sales') {
            getAllAssignedCustomers({
              teamMemberId: verifyOtpAPIResponse?.data?.inviteId || '',
              workspaceId: verifyOtpAPIResponse?.data?.workspaceId || '',
            })?.then((res) => {
              fetchWorkspaces();
            });
          } else {
            fetchWorkspaces();
            getUserPermissions();
          }
        }
      } else if (!isLoginScreen || !verifyOtpAPIResponse?.data?.workspaceId) {
        if (!sellerDetails.isEmail) {
          onUpdateValue('phoneNumber', loginVal || '');
        } else {
          onUpdateValue('emailId', loginVal || '');
        }
        onOtpVerified();
      }
    }
  }, [verifyOtpAPIResponse]);

  const navigateWithAnimation = (url, state = {}) => {
    sessionStorage.removeItem('pageVisited');
    // setAnimationClass('fade-out-left');
    setTimeout(() => {
      navigateToFunction(url, state);
    }, 400);
  };

  const navigateToTeamInviteAccept = (inviteDetails: TeamInvite) => {
    navigateWithAnimation('/team-member-accept-invite', {
      state: { inviteDetails: inviteDetails },
    });
  };

  const [fetchTeamInvites] = useLazyGetTeamInviteQuery();

  const getInvites = () => {
    fetchTeamInvites()
      .unwrap()
      .then((response) => {
        if (response && !_.isEmpty(response)) {
          navigateToTeamInviteAccept &&
            navigateToTeamInviteAccept(response?.[0]);
        } else {
          // getPrincipalInvites();
        }
      })
      .catch(() => {
        // getPrincipalInvites();
      });
  };

  useEffect(() => {
    if (workspacesResponse.isSuccess && workspacesResponse.data) {
      if (!_.isEmpty(workspacesResponse.data)) {
        if (!firebaseLoading) {
          console.log('firebaseLoading: ', firebaseLoading);
          // if (
          //   workspacesResponse.data?.[0]?.isSelfService &&
          //   agentDataFromFirebase &&
          //   agentDataFromFirebase?.length > 0 &&
          //   !agentDataFromFirebase?.find(
          //     (i): i is AgentFlowOptIn => 'optedIn' in i
          //   )?.optedIn
          // ) {
          //   console.log(
          //     'btoa encoded data : ',
          //     btoa(JSON.stringify(verifyOtpAPIResponse?.data))
          //   );
          //   window.location.href = `https://signup${
          //     process.env.NX_APP_ENV === 'QA' ? '-qa' : ''
          //   }.zotok.ai/login?data=${btoa(
          //     JSON.stringify(verifyOtpAPIResponse?.data)
          //   )}`;
          // } else {
          dispatch(authenticate());
          navigate(ALL_ROUTES.HOME_PAGE.path);
          // }
        }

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
        getInvites();

        // navigate('/team-member-accept-invite');
      }
    }
  }, [workspacesResponse, agentDataFromFirebase, firebaseLoading]);

  useEffect(() => {
    if (workspacesResponse?.isSuccess) {
      setFirebaseLoading(true);
      getAgentFlowProgress()?.finally(() => {
        console.log('setting firebaseloading to false');
        setFirebaseLoading(false);
      });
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
    sessionStorage.removeItem('pageVisited');
    if (
      !isAuthenticated &&
      (mobileOtpFromStore !== '' || emailOtpFromStore !== '')
    ) {
      dispatch(logOut());
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const anchorEl = mobileInputRef.current;
      const drawerEl = document.querySelector('.countries-list'); // Adjust selector if needed

      if (
        countryDrawerOpen &&
        anchorEl &&
        !anchorEl.contains(event.target as Node) &&
        drawerEl &&
        !drawerEl.contains(event.target as Node)
      ) {
        closeCountriesDrawer();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [countryDrawerOpen]);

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
    mobileInputRef,
    countryDrawerOpen,
    openCountriesDrawer,
    closeCountriesDrawer,
    setSelectedCountry,
    selectedCountry,
  };
};
