import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_ROUTES, SHARED_WEBPS } from '@zonofi/shared';
import {
  BusinessCategory,
  CompanyDetailsScreen,
  ContactDetailsScreen,
  ErrorScreen,
  LoadingScreen,
  PlanYourBusiness,
  RegistredScreen,
  SignUpGSTDetails,
  SignUpNow,
  WithoutGstin,
  YourIndustry,
} from '@zonofi/seller-sign-up-stack';
import { useSignUp } from './use-sign-up';
import './SignUp.scss';
import {
  ErrorVariants,
  SellerDetails,
  authenticate,
  dispatch,
  getRefreshToken,
  getToken,
  logOut,
  showToast,
  useAppSelector,
  useCreateSellerMutation,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useLazyValidateGSTDetailsQuery,
  useRegenerateTokenMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { isEmpty } from 'lodash';
import moment from 'moment';

export enum SignUpStep {
  OTP = 'OTP',
  GST_DETAILS = 'GST_DETAILS',
  WITHOUT_GSTIN = 'WITHOUT_GSTIN',
  COMPANY_DETAILS = 'COMPANY_DETAILS',
  CONTACT_DETAILS = 'CONTACT_DETAILS',
  BUSINESS_CATEGORY = 'BUSINESS_CATEGORY',
  YOUR_INDUSTRY = 'YOUR_INDUSTRY',
  PLAN_BUSINESS = 'PLAN_BUSINESS',
  LOADING = 'LOADING',
  LAUNCH = 'LAUNCH',
  ERROR = 'ERROR',
}

export const SignUp: React.FC<{ initialStep?: SignUpStep }> = ({
  initialStep = SignUpStep.OTP,
}) => {
  const navigate = useNavigate();
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';
  const {} = useSignUp();

  const [step, setStep] = useState<SignUpStep>(initialStep);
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
    validateGSTAPI(sellerDetails?.gstin);
  }, [sellerDetails?.gstin]);

  const onRegister = (planCode: string) => {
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
      companyName: sellerDetails?.companyName,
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
      industry: sellerDetails?.industry,
      planCode,
    });
  };
  const handleGoBackFromCompanyDetails = () => {
    setStep(SignUpStep.GST_DETAILS);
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

  const checkingExistingUser = () => {
    fetchWorkspacesAPI();
  };

  const closeErrorToast = () => {
    setErrorObj({
      isError: false,
      errorMsg: '',
    });
  };

  const renderStep = () => {
    switch (step) {
      case SignUpStep.OTP:
        return (
          <SignUpNow
            isWorkspaceApiLoading={fetchWorkspacesAPIResponse?.isLoading}
            onUpdateValue={onUpdateValue}
            checkingExistingUser={checkingExistingUser}
          />
        );
      case SignUpStep.GST_DETAILS:
        return (
          <SignUpGSTDetails
            setShowWithoutGstin={() => setStep(SignUpStep.WITHOUT_GSTIN)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
            validateGST={validateGST}
            isValidatingGST={validateGSTAPIResponse?.isLoading}
          />
        );
      case SignUpStep.WITHOUT_GSTIN:
        return (
          <WithoutGstin
            goBack={() => setStep(SignUpStep.GST_DETAILS)}
            setShowContactDetails={() => setStep(SignUpStep.CONTACT_DETAILS)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStep.COMPANY_DETAILS:
        return (
          <CompanyDetailsScreen
            goBack={handleGoBackFromCompanyDetails}
            setShowContactDetails={() => setStep(SignUpStep.CONTACT_DETAILS)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStep.CONTACT_DETAILS:
        return (
          <ContactDetailsScreen
            goBack={() => setStep(SignUpStep.COMPANY_DETAILS)}
            setBusinessCategory={() => setStep(SignUpStep.BUSINESS_CATEGORY)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStep.BUSINESS_CATEGORY:
        return (
          <BusinessCategory
            goBack={() => setStep(SignUpStep.CONTACT_DETAILS)}
            setYourIndustry={() => setStep(SignUpStep.YOUR_INDUSTRY)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStep.YOUR_INDUSTRY:
        return (
          <YourIndustry
            goBack={() => setStep(SignUpStep.BUSINESS_CATEGORY)}
            setPlanBusiness={() => setStep(SignUpStep.PLAN_BUSINESS)}
            onRegister={() => setStep(SignUpStep.PLAN_BUSINESS)}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
            isRegistering={isRegistering}
          />
        );
      case SignUpStep.PLAN_BUSINESS:
        return (
          <PlanYourBusiness
            setSellerDetails={setSellerDetails}
            onSelect={(planCode) => {
              onRegister(planCode);
              setStep(SignUpStep.LOADING);
            }}
            onError={() => {
              setStep(SignUpStep.ERROR);
            }}
            onUpdateValue={onUpdateValue}
            errorObj={errorObj}
            closeErrorToast={closeErrorToast}
          />
        );
      case SignUpStep.LOADING:
        return <LoadingScreen />;
      case SignUpStep.LAUNCH:
        return (
          <RegistredScreen
            sellerDetails={sellerDetails}
            handleContinue={handleLaunchApp}
            isLoading={isLaunching}
          />
        );
      case SignUpStep.ERROR:
        return <ErrorScreen />;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (
      !validateGSTAPIResponse.isFetching &&
      validateGSTAPIResponse?.isSuccess
    ) {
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
      setStep(SignUpStep.COMPANY_DETAILS);
    } else if (
      !validateGSTAPIResponse.isFetching &&
      validateGSTAPIResponse?.isError
    ) {
      console.log('validateGSTAPIResponse: ', validateGSTAPIResponse);
      //   setStep(SignUpStep.COMPANY_DETAILS);
      dispatch(
        showToast({
          message: (validateGSTAPIResponse.error as any)?.data?.message,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [validateGSTAPIResponse]);

  useEffect(() => {
    if (regenerateTokenAPIResponse?.isSuccess) {
      getUserPermissionsAPI();
    }
  }, [regenerateTokenAPIResponse]);

  useEffect(() => {
    if (getUserPermissionsAPIResponse?.isSuccess) {
      fetchWorkspacesAPI();
    }
  }, [getUserPermissionsAPIResponse]);

  useEffect(() => {
    if (registerSellerAPIResponse.isSuccess && registerSellerAPIResponse.data) {
      if (registerSellerAPIResponse?.data?.hostedPaymentPageUrl) {
        window.location.href =
          registerSellerAPIResponse?.data?.hostedPaymentPageUrl;
      }
    } else if (registerSellerAPIResponse.isError) {
      const fullMessage = (registerSellerAPIResponse?.error as any)?.data
        ?.message;
      const match = fullMessage.match(
        /(?:Error while creating workspace:\s*)+(.*)/
      );
      const finalMessage = match ? match[1] : fullMessage;
      setErrorObj({
        isError: true,
        errorMsg: finalMessage,
      });
      setStep(SignUpStep.PLAN_BUSINESS);
    }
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
      } else {
        setStep(SignUpStep.GST_DETAILS);
      }
    }
  }, [fetchWorkspacesAPIResponse]);

  console.log('sellerDetails: ', sellerDetails);

  return (
    <div
      className="sign-up"
      style={{
        flex: 1,
      }}
    >
      <img
        src={SHARED_WEBPS.SignUpBgWebp}
        alt=""
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: -1,
        }}
      />
      {renderStep()}
    </div>
  );
};

export const SignUpOnboard = () => {
  return <SignUp initialStep={SignUpStep.LAUNCH} />;
};
