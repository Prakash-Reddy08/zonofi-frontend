import React, { useState } from 'react';
import { SignUpContainer, SignUpNow } from '@zonofi/gandalf-components';
import { useLoginSignupScreen } from '@zonofi/gandalf-utilities';
// import { SignUpStepEnum } from '@zonofi/zo-types';
import './login-signup-screen.scss'

 type SignUpStepEnum =
  | 'PHONE'
  | 'OTP'
  | 'GST_DETAILS'
  | 'WITHOUT_GSTIN'
  | 'COMPANY_DETAILS'
  | 'CONTACT_DETAILS'
  | 'BUSINESS_CATEGORY'
  | 'YOUR_INDUSTRY'
  | 'PLAN_BUSINESS'
  | 'LOADING'
  | 'LAUNCH'
  | 'ERROR'
  | 'CONTACT_US';
const LoginSignupScreen: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const { onUpdateValue, sellerDetails, goToStep } = useLoginSignupScreen();
  const [currentStep, setCurrentStep] = useState<SignUpStepEnum>('PHONE');

  const renderStep = () => {
    switch (currentStep) {
      case 'OTP' || 'PHONE':
        return (
          <SignUpNow
            isWorkspaceApiLoading={false}
            onUpdateValue={onUpdateValue}
            sellerDetails={sellerDetails}
            onOtpVerified={() => goToStep(SignUpStepEnum.GST_DETAILS)}
          />
        );
      // case SignUpStepEnum.GST_DETAILS:
      //   return (
      //     <SignUpGSTDetails
      //       setShowWithoutGstin={() => {
      //         setGstError('');
      //         goToStep(SignUpStepEnum.WITHOUT_GSTIN);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //       validateGST={validateGST}
      //       isValidatingGST={validateGSTAPIResponse?.isLoading}
      //       gstErrorMessage={gstError}
      //     />
      //   );
      // case SignUpStepEnum.WITHOUT_GSTIN:
      //   return (
      //     <WithoutGstin
      //       goBack={() => goToStep(SignUpStepEnum.GST_DETAILS)}
      //       setShowContactDetails={() =>
      //         goToStep(SignUpStepEnum.CONTACT_DETAILS)
      //       }
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepEnum.COMPANY_DETAILS:
      //   return (
      //     <CompanyDetailsScreen
      //       goBack={handleGoBackFromCompanyDetails}
      //       setShowContactDetails={() => {
      //         resetData();
      //         goToStep(SignUpStepEnum.CONTACT_DETAILS);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepEnum.CONTACT_DETAILS:
      //   return (
      //     <ContactDetailsScreen
      //       goBack={() =>
      //         goToStep(
      //           sellerDetails.gstin?.length === 0
      //             ? SignUpStepEnum.WITHOUT_GSTIN
      //             : SignUpStepEnum.COMPANY_DETAILS
      //         )
      //       }
      //       setBusinessCategory={() => {
      //         goToStep(SignUpStepEnum.BUSINESS_CATEGORY);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepEnum.BUSINESS_CATEGORY:
      //   return (
      //     <BusinessCategory
      //       goBack={() => goToStep(SignUpStepEnum.CONTACT_DETAILS)}
      //       setYourIndustry={() => goToStep(SignUpStepEnum.YOUR_INDUSTRY)}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepEnum.YOUR_INDUSTRY:
      //   return (
      //     <YourIndustry
      //       goBack={() => goToStep(SignUpStepEnum.BUSINESS_CATEGORY)}
      //       setPlanBusiness={() => goToStep(SignUpStepEnum.PLAN_BUSINESS)}
      //       onRegister={() => {
      //         onRegister();
      //         goToStep(SignUpStepEnum.LOADING);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //       isRegistering={isRegistering}
      //       errorObj={errorObj}
      //       closeErrorToast={closeErrorToast}
      //     />
      //   );
      
      // case SignUpStepEnum.LOADING:
      //   return <LoadingScreen />;
      // case SignUpStepEnum.LAUNCH:
      //   return (
      //     <RegistredScreen
      //       sellerDetails={sellerDetails}
      //       handleContinue={handleLaunchApp}
      //       isLoading={isLaunching}
      //     />
      //   );
      // case SignUpStepEnum.ERROR:
      //   return <ErrorScreen />;
      // case SignUpStepEnum.CONTACT_US:
      //   return <ContactUsScreen />;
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
       <SignUpContainer
      setErrorMessage={()=>{}}
      setInputErrors={()=>{}}
      setShowOtpInput={()=>{}}
      otpScreen={true}
    >
    </SignUpContainer>
    </div>
  );
};

export { LoginSignupScreen };
