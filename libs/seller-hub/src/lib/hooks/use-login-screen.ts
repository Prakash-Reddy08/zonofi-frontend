import { SellerDetails } from '@zonofi/zo-types';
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

  //fuctions
  const onUpdateValue = (key: string, value: string | boolean) => {
    setSellerDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return {
    onUpdateValue,
    sellerDetails,
  };
};
