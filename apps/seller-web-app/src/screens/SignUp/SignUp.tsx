import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_ROUTES, SHARED_SVGS, finService } from '@zonofi/shared';
import {
  BusinessCategory,
  CompanyDetailsScreen,
  ContactDetailsScreen,
  ContactUsScreen,
  ErrorScreen,
  LoadingScreen,
  RegistredScreen,
  SignUpGSTDetails,
  SignUpNow,
  WithoutGstin,
  YourIndustry,
} from '@zonofi/seller-sign-up-stack';
import { useSignUp } from './use-sign-up';
import './SignUp.scss';
import {
  SellerDetails,
  SignUpStepEnum,
  authenticate,
  dispatch,
  getRefreshToken,
  getToken,
  useAppSelector,
  useCreateSellerMutation,
  useLazyGetBusinessPlanDetailsQuery,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useLazyValidateGSTDetailsQuery,
  useRegenerateTokenMutation,
  getUserData,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { isEmpty } from 'lodash';
import moment from 'moment';

export const SignUp: React.FC<{ initialStep?: SignUpStepEnum }> = ({
  initialStep = SignUpStepEnum.OTP,
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStep =
    (searchParams.get('step') as SignUpStepEnum) || initialStep;
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';
  const {} = useSignUp();

  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [step, setStep] = useState<SignUpStepEnum>(initialStep);
  const [sellerDetails, setSellerDetails] = useState<SellerDetails>({
    phoneNumber: '',
    gstin: '',
    tradeName: '',
    companyName: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    contactName: '',
    emailId: '',
    category: undefined,
    industry: undefined,
    gstValidTill: '',
    planCode: '',
    isEmail: false,
    selectedPlan: '',
  });
  const [errorObj, setErrorObj] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });
  const [gstError, setGstError] = useState<string>('');
  const [registerSellerAPI, registerSellerAPIResponse] =
    useCreateSellerMutation();
  const [validateGSTAPI, validateGSTAPIResponse] =
    useLazyValidateGSTDetailsQuery();
  const [getUserPermissionsAPI, getUserPermissionsAPIResponse] =
    useLazyGetUserPermissionsQuery();
  const [fetchWorkspacesAPI, fetchWorkspacesAPIResponse] =
    useLazyGetWorkspaceQuery();
  const [regenerateTokenAPI, regenerateTokenAPIResponse] =
    useRegenerateTokenMutation();
  const [getBusinessPlanDetailsAPI, getBusinessPlanDetailsAPIResponse] =
    useLazyGetBusinessPlanDetailsQuery();

  const planCode = useMemo(() => {
    if (
      getBusinessPlanDetailsAPIResponse?.data &&
      getBusinessPlanDetailsAPIResponse?.data?.plans?.length > 0
    ) {
      const onDemandPlanCode =
        getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
          (plan) => plan?.name === 'On_Demand'
        )?.plan_code;
      return onDemandPlanCode;
    }
    return '';
  }, [getBusinessPlanDetailsAPIResponse]);
  const isRegistering = useMemo(() => {
    return (
      registerSellerAPIResponse?.isLoading ||
      regenerateTokenAPIResponse?.isLoading ||
      getUserPermissionsAPIResponse?.isLoading ||
      fetchWorkspacesAPIResponse?.isLoading
    );
  }, [
    registerSellerAPIResponse,
    regenerateTokenAPIResponse,
    getUserPermissionsAPIResponse,
    fetchWorkspacesAPIResponse,
  ]);

  const isLaunching = useMemo(() => {
    return (
      regenerateTokenAPIResponse?.isLoading ||
      getUserPermissionsAPIResponse?.isLoading ||
      fetchWorkspacesAPIResponse?.isLoading
    );
  }, [
    regenerateTokenAPIResponse,
    getUserPermissionsAPIResponse,
    fetchWorkspacesAPIResponse,
  ]);

  const onUpdateValue = (key: string, value: string) => {
    let temp = { ...sellerDetails };
    temp[key] = value;
    setSellerDetails({ ...temp });
  };

  const validateGST = useCallback(() => {
    resetData();
    validateGSTAPI(sellerDetails?.gstin);
  }, [sellerDetails?.gstin]);

  const onRegister = () => {
    registerSellerAPI({
      ...(sellerDetails?.gstin?.length !== 0
        ? { gstIn: sellerDetails?.gstin }
        : {}),
      ...(sellerDetails?.gstValidTill
        ? {
            gstValidityEndDate: moment(
              sellerDetails?.gstValidTill,
              'DD/MM/YYYY'
            ).format('YYYY-MM-DD'),
          }
        : {}),
      spaceName: sellerDetails?.companyName,
      companyName: sellerDetails?.tradeName || sellerDetails?.companyName,
      address: {
        address1: sellerDetails?.address,
        address2: '',
        city: sellerDetails?.city,
        state: sellerDetails?.state,
        pincode: sellerDetails?.pinCode,
      },
      firstName: sellerDetails?.contactName,
      companyEmail: sellerDetails?.emailId,
      businessCategory: sellerDetails?.category,
      mobile: `091${sellerDetails?.phoneNumber}`,
      industry: sellerDetails?.industry,
      planCode: planCode,
    });
    if (planCode === 'custom') {
      goToStep(SignUpStepEnum.CONTACT_US);
    }
  };
  const handleGoBackFromCompanyDetails = () => {
    goToStep(SignUpStepEnum.GST_DETAILS);
    setSellerDetails((prev) => {
      return {
        ...prev,
        gstin: '',
        tradeName: '',
        companyName: '',
        address: '',
        city: '',
        state: '',
        pinCode: '',
        gstValidTill: '',
      };
    });
  };
  const handleLaunchApp = () => {
    regenerateTokenAPI({ token, refreshToken });
  };

  const closeErrorToast = () => {
    setErrorObj({
      isError: false,
      errorMsg: '',
    });
  };

  const goToStep = (step: SignUpStepEnum) => {
    setStep(step);
    setSearchParams({ step });
  };
  const resetData = () => {
    setSellerDetails((prev) => ({
      ...prev,
      ...(prev.emailId ? { phoneNumber: '' } : { emailId: '' }),
      contactName: '',
      category: undefined,
      industry: undefined,
    }));
  };
  const renderStep = () => {
    switch (currentStep) {
      case SignUpStepEnum.OTP || SignUpStepEnum.PHONE:
        return (
          <SignUpNow
            isWorkspaceApiLoading={fetchWorkspacesAPIResponse?.isLoading}
            onUpdateValue={onUpdateValue}
            sellerDetails={sellerDetails}
            onOtpVerified={() => goToStep(SignUpStepEnum.GST_DETAILS)}
          />
        );
      case SignUpStepEnum.GST_DETAILS:
        return (
          <SignUpGSTDetails
            setShowWithoutGstin={() => {
              setGstError('');
              goToStep(SignUpStepEnum.WITHOUT_GSTIN);
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
            validateGST={validateGST}
            isValidatingGST={validateGSTAPIResponse?.isLoading}
            gstErrorMessage={gstError}
          />
        );
      case SignUpStepEnum.WITHOUT_GSTIN:
        return (
          <WithoutGstin
            goBack={() => goToStep(SignUpStepEnum.GST_DETAILS)}
            setShowContactDetails={() =>
              goToStep(SignUpStepEnum.CONTACT_DETAILS)
            }
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStepEnum.COMPANY_DETAILS:
        return (
          <CompanyDetailsScreen
            goBack={handleGoBackFromCompanyDetails}
            setShowContactDetails={() => {
              resetData();
              goToStep(SignUpStepEnum.CONTACT_DETAILS);
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStepEnum.CONTACT_DETAILS:
        return (
          <ContactDetailsScreen
            goBack={() =>
              goToStep(
                sellerDetails.gstin?.length === 0
                  ? SignUpStepEnum.WITHOUT_GSTIN
                  : SignUpStepEnum.COMPANY_DETAILS
              )
            }
            setBusinessCategory={() => {
              goToStep(SignUpStepEnum.BUSINESS_CATEGORY);
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStepEnum.BUSINESS_CATEGORY:
        return (
          <BusinessCategory
            goBack={() => goToStep(SignUpStepEnum.CONTACT_DETAILS)}
            setYourIndustry={() => goToStep(SignUpStepEnum.YOUR_INDUSTRY)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStepEnum.YOUR_INDUSTRY:
        return (
          <YourIndustry
            goBack={() => goToStep(SignUpStepEnum.BUSINESS_CATEGORY)}
            setPlanBusiness={() => goToStep(SignUpStepEnum.PLAN_BUSINESS)}
            onRegister={() => {
              onRegister();
              goToStep(SignUpStepEnum.LOADING);
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
            isRegistering={isRegistering}
            errorObj={errorObj}
            closeErrorToast={closeErrorToast}
          />
        );
      //   case SignUpStepEnum.PLAN_BUSINESS:
      //     return (
      //       <PlanYourBusiness
      //         setSellerDetails={setSellerDetails}
      //         onSelect={(planCode) => {

      //           if (planCode === 'custom') {
      //             goToStep(SignUpStepEnum.CONTACT_US);
      //           } else {
      //             goToStep(SignUpStepEnum.LOADING);
      //           }
      //         }}
      //         onError={() => {
      //           goToStep(SignUpStepEnum.ERROR);
      //         }}
      //         onUpdateValue={onUpdateValue}
      //         errorObj={errorObj}
      //         closeErrorToast={closeErrorToast}
      //       />
      //     );
      case SignUpStepEnum.LOADING:
        return <LoadingScreen />;
      case SignUpStepEnum.LAUNCH:
        return (
          <RegistredScreen
            sellerDetails={sellerDetails}
            handleContinue={handleLaunchApp}
            isLoading={isLaunching}
          />
        );
      case SignUpStepEnum.ERROR:
        return <ErrorScreen />;
      case SignUpStepEnum.CONTACT_US:
        return <ContactUsScreen />;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (validateGSTAPIResponse?.isSuccess) {
      console.log('validateGSTAPIResponse: ', validateGSTAPIResponse);
      if (validateGSTAPIResponse?.data) {
        setSellerDetails((prev) => {
          return {
            ...prev,
            companyName: validateGSTAPIResponse?.data?.firm_name,
            gstValidTill: validateGSTAPIResponse?.data?.valid_till,
            gstin: validateGSTAPIResponse?.data?.gstin_number,
            address: validateGSTAPIResponse?.data?.address?.st,
            city: validateGSTAPIResponse?.data?.address?.dst,
            state: validateGSTAPIResponse?.data?.address?.stcd,
            pinCode: validateGSTAPIResponse?.data?.address?.pncd,
            tradeName: validateGSTAPIResponse?.data?.address?.bnm,
          };
        });
      }
      setGstError('');
      finService.trackEvent('signup-gstin-provided', {
        user_id: userData?.id,
        email: userData?.email,
        name: userData?.firstName + ' ' + userData?.lastName,
        sellerWorkspaceId: workspaceId,
      });
      goToStep(SignUpStepEnum.COMPANY_DETAILS);
    } else if (validateGSTAPIResponse?.isError) {
      console.log('validateGSTAPIResponse: ', validateGSTAPIResponse);
      //   dispatch(
      //     showToast({
      //       message: (validateGSTAPIResponse.error as any)?.data?.message,
      //       type: ErrorVariants.DANGER,
      //       canDisplay: true,
      //       responseStatus: 'Error',
      //     })
      //   );
      setGstError((validateGSTAPIResponse.error as any)?.data?.message);
    }
  }, [validateGSTAPIResponse]);

  useEffect(() => {
    if (regenerateTokenAPIResponse?.isSuccess) {
      getUserPermissionsAPI();
    }
  }, [regenerateTokenAPIResponse]);

  const isProduction = getConfigValue('APP_ENV') === 'QA';
  const googleScriptId = getConfigValue('GOOGLE_SCRIPT_ID');
  const regenerateTokenAPIFn = async () => {
    try {
      const response = await fetch(
        `https://script.google.com/macros/s/AKfycbyulqdpQo7GdtwXcvRz6CUm_6s1Bqcnipvayhkne7XCw1YpLcxLLbkp-uzrfmtt5n1JcA/exec`,
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
          body: JSON.stringify({
            keyCustomer: sellerDetails?.tradeName,
            firmName: sellerDetails?.companyName,
            vertical: 'Brand',
            city: sellerDetails?.city,
            phoneNumber: sellerDetails?.phoneNumber,
            emailAddress: sellerDetails?.emailId,
            stage: 'S3',
            sequence: '1',
          }),
        }
      );

      const text = await response.json();
      console.log('Response from server:', text);
    } catch (error) {
      console.error('Error sending data:', error);
    }
    // console.log('regenerateToken333');
    // handleAppRedirection();
  };
  useEffect(() => {
    const googleSheetFn = async () => {
      try {
        console.log('isProduction');
        await regenerateTokenAPIFn();
      } catch {
        console.log('googleSheet Api Failled');
      }
    };

    if (step === SignUpStepEnum?.GST_DETAILS) {
      googleSheetFn();
    }
  }, [step]);

  useEffect(() => {
    if (getUserPermissionsAPIResponse?.isSuccess) {
      fetchWorkspacesAPI();
    }
  }, [getUserPermissionsAPIResponse]);

  useEffect(() => {
    const handleResponse = async () => {
      if (
        registerSellerAPIResponse.isSuccess &&
        registerSellerAPIResponse.data
      ) {
        // Await the token regeneration before continuing

        if (registerSellerAPIResponse?.data?.hostedPaymentPageUrl) {
          window.location.href =
            registerSellerAPIResponse?.data?.hostedPaymentPageUrl;
        } else {
          finService.trackEvent('signup-complete', {
            user_id: userData?.id,
            email: userData?.email,
            name: userData?.firstName + ' ' + userData?.lastName,
            sellerWorkspaceId: workspaceId,
          });
          goToStep(SignUpStepEnum.LAUNCH);
        }
      } else if (registerSellerAPIResponse.isError) {
        const fullMessage = (registerSellerAPIResponse?.error as any)?.data
          ?.message;
        const match = fullMessage?.match(
          /(?:Error while creating workspace:\s*)+(.*)/
        );
        const finalMessage = match ? match[1] : fullMessage;
        setErrorObj({
          isError: true,
          errorMsg: finalMessage,
        });
        goToStep(SignUpStepEnum.YOUR_INDUSTRY);
      }
    };

    handleResponse();
  }, [registerSellerAPIResponse]);

  useEffect(() => {
    if (
      fetchWorkspacesAPIResponse.isSuccess &&
      fetchWorkspacesAPIResponse.data
    ) {
      if (!isEmpty(fetchWorkspacesAPIResponse.data)) {
        dispatch(authenticate());
        navigate(ALL_ROUTES.HOME_PAGE.path);
        localStorage.removeItem('selectedPlan');
      } else if (step !== SignUpStepEnum.LAUNCH) {
        goToStep(SignUpStepEnum.GST_DETAILS);
      }
    }
  }, [fetchWorkspacesAPIResponse]);

  useEffect(() => {
    getBusinessPlanDetailsAPI();
  }, []);
  console.log('sellerDetails: ', sellerDetails);

  return (
    <div
      className="sign-up"
      style={{
        flex: 1,
      }}
    >
      <img src={SHARED_SVGS.SignUpBg} alt="" className="sign-up-background" />
      {renderStep()}
    </div>
  );
};
