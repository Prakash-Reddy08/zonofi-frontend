import { useState } from 'react';

const steps = ['Details', 'Products', 'Customers'];
export const useCreateCampaign = () => {
  const [currentStep, setCurrentStep] = useState(steps[0]);
  return {
    steps,
    currentStep,
    setCurrentStep,
  };
};
