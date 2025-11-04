import React, { useState } from 'react';
import { SignUpNow } from '@zonofi/seller-sign-up-stack';
import './SignUp.scss';
import { SellerDetails, SignUpStepEnum } from '@zonofi/seller-rtk-store';

export const SignUp: React.FC<{ initialStep?: SignUpStepEnum }> = ({
  initialStep = SignUpStepEnum.OTP,
}) => {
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

  const onUpdateValue = (key: string, value: string) => {
    const temp = { ...sellerDetails };
    temp[key] = value;
    setSellerDetails({ ...temp });
  };

  return (
    <div
      className="sign-up"
      style={{
        flex: 1,
      }}
    >
      <img
        src={
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/signup-bg.svg'
        }
        alt=""
        className="sign-up-background"
      />
      <SignUpNow
        isWorkspaceApiLoading={false}
        onUpdateValue={onUpdateValue}
        sellerDetails={sellerDetails}
        onOtpVerified={() => {}}
      />
    </div>
  );
};
