
import {  SignUpStepType, SellerDetails } from '@zonofi/zo-types';
import { useState } from 'react';
export const useLoginSignupScreen = () => {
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
   
      const onUpdateValue = (key: string, value: string | boolean) => {
        const temp = { ...sellerDetails };
        // temp[key] = value;
        setSellerDetails({ ...temp });
      };

      const goToStep = (step: SignUpStepType) => {
        // setStep(step);
        // setSearchParams({ step });
      };

      
      return {
        onUpdateValue,
        sellerDetails,
        goToStep,
      }
  
};
