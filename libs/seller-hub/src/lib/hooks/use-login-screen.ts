import { SellerDetails } from '@zonofi/zo-types';
import {
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/zono-money-store';
import { useState } from 'react';

export const useLoginScreen = () => {
  const [sellerDetails, setSellerDetails] = useState<Partial<SellerDetails>>({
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

  const [sendOTPApiReq, sendOTPApiRes] = useSendOTPMutation();
  const [resendOTPApiReq, resendOTPApiRes] = useResendOTPMutation();
  const [verifyOTPApiReq, verifyOTPApiRes] = useVerifyOTPMutation();

  //fuctions
  const onUpdateValue = (key: string, value: string | boolean) => {
    setSellerDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return {
    onUpdateValue,
    resendOTPApiRes,
    resendOTPApiReq,
    sellerDetails,
    sendOTPApiRes,
    sendOTPApiReq,
    verifyOTPApiRes,
    verifyOTPApiReq,
  };
};
