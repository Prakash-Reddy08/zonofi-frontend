import { SignUpStepType, SellerDetails } from '@zonofi/zo-types';
import { useState, useEffect, useMemo } from 'react';
import {
  useRegenerateTokenMutation,
  getToken,
  getRefreshToken,
  useAppSelector,
  authenticate,
  dispatch,
} from '@zonofi/zono-money-store';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { SELLER_WEBAPP_ROUTES } from '../constants';

export const useLoginScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname; // e.g., "/signup/OTP"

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
    utmSource: '',
    utmCampaign: '',
    utmMedium: '',
  });
  // constants
  const googleScriptId = getConfigValue('GOOGLE_SCRIPT_ID');
  const isProduction = getConfigValue('APP_ENV') === 'PROD';

  // searchParams
  const [searchParams, setSearchParams] = useSearchParams();

  // redux states
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);

  // local states
  const [gstError, setGstError] = useState<string>('');
  const [step, setStep] = useState<SignUpStepType>('PHONE');
  const [errorObj, setErrorObj] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });

  // apis
  const [regenerateTokenAPI, regenerateTokenAPIResponse] =
    useRegenerateTokenMutation();

  // useMemos
  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);

  //fuctions
  const onUpdateValue = (key: string, value: string | boolean) => {
    setSellerDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const goToStep = (step: SignUpStepType) => {
    setStep(step);
    setSearchParams({ step });
  };

  const resetData = () => {
    setSellerDetails((prev) => ({
      ...prev,
      ...(prev.isEmail ? { phoneNumber: '' } : { emailId: '' }),
      contactName: '',
      category: undefined,
      industry: undefined,
    }));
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

  // useEffects
  useEffect(() => {
    if (regenerateTokenAPIResponse?.isSuccess) {
      // handleAppRedirection();
      dispatch(authenticate());
      navigate(SELLER_WEBAPP_ROUTES.ORDERS_LIST);
    }
  }, [regenerateTokenAPIResponse]);

  return {
    navigate,
    stepFromPath,
    onUpdateValue,
    sellerDetails,
    goToStep,
    gstError,
    setGstError,
    resetData,
    errorObj,
    closeErrorToast,
    step,
    handleLaunchApp,
    isLaunching: regenerateTokenAPIResponse?.isLoading,
    setSellerDetails,
  };
};
