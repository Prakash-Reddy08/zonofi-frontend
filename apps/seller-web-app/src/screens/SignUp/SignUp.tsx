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
import { dispatch, logOut } from '@zonofi/seller-rtk-store';

export const SignUp: React.FC = () => {
  const {} = useSignUp();

  const [isOtpVerified, setIsOtpVerified] = useState(true);
  const [showCompanyDetails, setShowCompanyDetails] = useState(false);
  const [showWithoutGstin, setShowWithoutGstin] = useState(false);
  const [showContactDetails, setShowContactDetails] = useState(false);
  const [businessCategory, setBusinessCategory] = useState(false);
  const [yourIndustry, setYourIndustry] = useState(false);
  const [planBusiness, setPlanBusiness] = useState(false);

  useEffect(() => {
    dispatch(logOut());
  }, []);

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
      {!isOtpVerified ? (
        <SignUpNow setIsOtpVerified={setIsOtpVerified} />
      ) : showContactDetails ? (
        <ContactDetailsScreen
          goBack={() => setShowContactDetails(false)}
          setBusinessCategory={setBusinessCategory}
        />
      ) : showCompanyDetails ? (
        <CompanyDetailsScreen
          goBack={() => setShowCompanyDetails(false)}
          setShowContactDetails={setShowContactDetails}
        />
      ) : showWithoutGstin ? (
        <WithoutGstin
          goBack={() => setShowWithoutGstin(false)}
          setShowContactDetails={setShowContactDetails}
        />
      ) : businessCategory ? (
        <BusinessCategory
          goBack={() => setBusinessCategory(false)}
          setYourIndustry={setYourIndustry}
        />
      ) : yourIndustry ? (
        <YourIndustry
          goBack={() => setYourIndustry(false)}
          setPlanBusiness={setPlanBusiness}
        />
      ) : planBusiness ? (
        <PlanYourBusiness goBack={() => setPlanBusiness(false)} />
      ) : (
        <SignUpGSTDetails
          setShowCompanyDetails={setShowCompanyDetails}
          setShowWithoutGstin={setShowWithoutGstin}
        />
      )}
    </div>
  );
};
