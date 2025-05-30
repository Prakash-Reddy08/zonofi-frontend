import React, { useState } from 'react';
import { SignUpNow } from '@zonofi/gandalf-components';
import { useLoginSignupScreen } from '@zonofi/gandalf-utilities';
import  { SignUpStepType}  from '@zonofi/zo-types';
import './login-signup-screen.scss'


const LoginSignupScreen: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const { onUpdateValue, sellerDetails, goToStep } = useLoginSignupScreen();
  const [currentStep, setCurrentStep] = useState<SignUpStepType>('PHONE');

  const renderStep = () => {
    console.log('i am rendering step')
    switch (currentStep) {
      case 'PHONE':
      case 'OTP':
            console.log('i am rendering otp step')
        return (
          <SignUpNow
            isWorkspaceApiLoading={false}
            onUpdateValue={onUpdateValue}
            sellerDetails={sellerDetails}
            onOtpVerified={() => goToStep('GST_DETAILS')}
          />
        );
      // case SignUpStepType.GST_DETAILS:
      //   return (
      //     <SignUpGSTDetails
      //       setShowWithoutGstin={() => {
      //         setGstError('');
      //         goToStep(SignUpStepType.WITHOUT_GSTIN);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //       validateGST={validateGST}
      //       isValidatingGST={validateGSTAPIResponse?.isLoading}
      //       gstErrorMessage={gstError}
      //     />
      //   );
      // case SignUpStepType.WITHOUT_GSTIN:
      //   return (
      //     <WithoutGstin
      //       goBack={() => goToStep(SignUpStepType.GST_DETAILS)}
      //       setShowContactDetails={() =>
      //         goToStep(SignUpStepType.CONTACT_DETAILS)
      //       }
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepType.COMPANY_DETAILS:
      //   return (
      //     <CompanyDetailsScreen
      //       goBack={handleGoBackFromCompanyDetails}
      //       setShowContactDetails={() => {
      //         resetData();
      //         goToStep(SignUpStepType.CONTACT_DETAILS);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepType.CONTACT_DETAILS:
      //   return (
      //     <ContactDetailsScreen
      //       goBack={() =>
      //         goToStep(
      //           sellerDetails.gstin?.length === 0
      //             ? SignUpStepType.WITHOUT_GSTIN
      //             : SignUpStepType.COMPANY_DETAILS
      //         )
      //       }
      //       setBusinessCategory={() => {
      //         goToStep(SignUpStepType.BUSINESS_CATEGORY);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepType.BUSINESS_CATEGORY:
      //   return (
      //     <BusinessCategory
      //       goBack={() => goToStep(SignUpStepType.CONTACT_DETAILS)}
      //       setYourIndustry={() => goToStep(SignUpStepType.YOUR_INDUSTRY)}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //     />
      //   );
      // case SignUpStepType.YOUR_INDUSTRY:
      //   return (
      //     <YourIndustry
      //       goBack={() => goToStep(SignUpStepType.BUSINESS_CATEGORY)}
      //       setPlanBusiness={() => goToStep(SignUpStepType.PLAN_BUSINESS)}
      //       onRegister={() => {
      //         onRegister();
      //         goToStep(SignUpStepType.LOADING);
      //       }}
      //       sellerDetails={sellerDetails}
      //       onUpdateValue={onUpdateValue}
      //       isRegistering={isRegistering}
      //       errorObj={errorObj}
      //       closeErrorToast={closeErrorToast}
      //     />
      //   );
      
      // case SignUpStepType.LOADING:
      //   return <LoadingScreen />;
      // case SignUpStepType.LAUNCH:
      //   return (
      //     <RegistredScreen
      //       sellerDetails={sellerDetails}
      //       handleContinue={handleLaunchApp}
      //       isLoading={isLaunching}
      //     />
      //   );
      // case SignUpStepType.ERROR:
      //   return <ErrorScreen />;
      // case SignUpStepType.CONTACT_US:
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
       
    </div>
  );
};

export { LoginSignupScreen };
