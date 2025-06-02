import React, { useState } from 'react';
import { SignUpNow, SignUpGSTDetails, WithoutGstin, CompanyDetailsScreen, ContactDetailsScreen, BusinessCategory, YourIndustry, LoadingScreen, RegistredScreen, ErrorScreen, ContactUsScreen } from '@zonofi/gandalf-components';
import { useLoginSignupScreen } from '@zonofi/gandalf-utilities';
import './login-signup-screen.scss'


const LoginSignupScreen: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const { onUpdateValue, sellerDetails, goToStep, gstError, setGstError, validateGST, validateGSTAPIResponse, resetData, handleGoBackFromCompanyDetails, onRegister, isRegistering, errorObj, closeErrorToast, step, handleLaunchApp , isLaunching } = useLoginSignupScreen();
  console.log('sellerDetails my precious', sellerDetails)
  const renderStep = () => {
    console.log('i am rendering step')
    switch (step) {
      case 'PHONE':
      case 'OTP':
            console.log('i am rendering otp step')
        return (
          <SignUpNow
            isWorkspaceApiLoading={false}
            onUpdateValue={onUpdateValue}
            sellerDetails={sellerDetails}
            onOtpVerified={() => { 
              console.log('i am rendering otp verified')
              goToStep('GST_DETAILS')}}
          />
        );
      case 'GST_DETAILS':
        return (
          <SignUpGSTDetails
            setShowWithoutGstin={() => {
              setGstError('');
              goToStep('WITHOUT_GSTIN');
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
            validateGST={validateGST}
            isValidatingGST={validateGSTAPIResponse?.isLoading}
            gstErrorMessage={gstError}
          />
        );
      case 'WITHOUT_GSTIN':
        return (
          <WithoutGstin
            goBack={() => goToStep('GST_DETAILS')}
            setShowContactDetails={() =>
              goToStep('CONTACT_DETAILS')
            }
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case 'COMPANY_DETAILS':
        return (
          <CompanyDetailsScreen
            goBack={handleGoBackFromCompanyDetails}
            setShowContactDetails={() => {
              resetData();
              goToStep('CONTACT_DETAILS');
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case 'CONTACT_DETAILS':
        return (
          <ContactDetailsScreen
            goBack={() =>
              goToStep(
                sellerDetails.gstin?.length === 0
                  ? 'WITHOUT_GSTIN'
                  : 'COMPANY_DETAILS'
              )
            }
            setBusinessCategory={() => {
              goToStep('BUSINESS_CATEGORY');
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
          case 'BUSINESS_CATEGORY':
        return (
          <BusinessCategory
            goBack={() => goToStep('CONTACT_DETAILS')}
            setYourIndustry={() => goToStep('YOUR_INDUSTRY')}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
          />
        );
      case 'YOUR_INDUSTRY':
        return (
          <YourIndustry
            goBack={() => goToStep('BUSINESS_CATEGORY')}
            setPlanBusiness={() => goToStep('PLAN_BUSINESS')}
            onRegister={() => {
              onRegister();
              goToStep('LOADING');
            }}
            sellerDetails={sellerDetails}
            onUpdateValue={onUpdateValue}
            isRegistering={isRegistering}
            errorObj={errorObj}
            closeErrorToast={closeErrorToast}
          />
        );
      
      case 'LOADING':
        return <LoadingScreen />;
      case 'LAUNCH':
        return (
          <RegistredScreen
            sellerDetails={sellerDetails}
            handleContinue={handleLaunchApp}
            isLoading={isLaunching}
          />
        );
      case 'ERROR':
        return <ErrorScreen />;
      case 'CONTACT_US':
        return <ContactUsScreen />;
      default:
        return null;
    }
  };

  return (
    <div
      className="sign-up"
      style={{
        flex: 1,
      }}
    >
      {!imageLoaded && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f0f0f0',
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #3498db',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }}
          />
        </div>
      )}
      <img
        src={`https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/signup-bg.svg`}
        alt=""
        onLoad={() => setImageLoaded(true)}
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

export { LoginSignupScreen };
