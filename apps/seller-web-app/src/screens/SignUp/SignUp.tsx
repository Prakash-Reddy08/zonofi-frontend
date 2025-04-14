import React, { useEffect, useState } from 'react';
import { SHARED_PNGS } from '@zonofi/shared';
import {
  BusinessCategory,
  CompanyDetailsScreen,
  ContactDetailsScreen,
  PlanYourBusiness,
  SignUpGSTDetails,
  SignUpNow,
  WithoutGstin,
  YourIndustry,
} from '@zonofi/seller-sign-up-stack';
import { useSignUp } from './use-sign-up';
import './SignUp.scss';
import {
  SellerDetails,
  dispatch,
  logOut,
  useLazyGetGSTDetailsQuery,
} from '@zonofi/seller-rtk-store';

export enum SignUpStep {
  OTP = 'OTP',
  GST_DETAILS = 'GST_DETAILS',
  WITHOUT_GSTIN = 'WITHOUT_GSTIN',
  COMPANY_DETAILS = 'COMPANY_DETAILS',
  CONTACT_DETAILS = 'CONTACT_DETAILS',
  BUSINESS_CATEGORY = 'BUSINESS_CATEGORY',
  YOUR_INDUSTRY = 'YOUR_INDUSTRY',
  PLAN_BUSINESS = 'PLAN_BUSINESS',
}

export const SignUp: React.FC = () => {
  const {} = useSignUp();

  const [step, setStep] = useState<SignUpStep>(SignUpStep.GST_DETAILS);
  const [sellerDetails, setSellerDetails] = useState<SellerDetails>({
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
  });

  const [validateGSTAPI, validateGSTAPIResponse] = useLazyGetGSTDetailsQuery();

  const onUpdateValue = (key: string, value: string) => {
    let temp = { ...sellerDetails };
    temp[key] = value;
    setSellerDetails({ ...temp });
  };

  const validateGST = () => {
    validateGSTAPI(sellerDetails?.gstin);
  };

  const onRegister = () => {};

  const renderStep = () => {
    switch (step) {
      case SignUpStep.OTP:
        return (
          <SignUpNow setIsOtpVerified={() => setStep(SignUpStep.GST_DETAILS)} />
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
            goBack={() => setStep(SignUpStep.GST_DETAILS)}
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
            onRegister={onRegister}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case SignUpStep.PLAN_BUSINESS:
        return (
          <PlanYourBusiness goBack={() => setStep(SignUpStep.YOUR_INDUSTRY)} />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    dispatch(logOut());
  }, []);

  useEffect(() => {
    if (validateGSTAPIResponse?.isSuccess) {
      console.log('validateGSTAPIResponse: ', validateGSTAPIResponse);
      setStep(SignUpStep.COMPANY_DETAILS);
    } else if (validateGSTAPIResponse?.isError) {
      console.log('validateGSTAPIResponse: ', validateGSTAPIResponse);
      setStep(SignUpStep.COMPANY_DETAILS);
    }
  }, [validateGSTAPIResponse]);

  console.log('sellerDetails: ', sellerDetails);

  return (
    <div
      className="sign-up"
      style={{
        backgroundImage: `url(${SHARED_PNGS.SignUpBg})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        flex: 1,
      }}
    >
      {renderStep()}
    </div>
  );
};
