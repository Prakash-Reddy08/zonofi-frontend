import React from 'react';
import { useCreateScheme } from '../hooks/useCreateScheme';
import {
  CreateSchemeDetails,
  CreateSchemeHeader,
} from '@zonofi/commerce-schemes-stack';
import './create-scheme-screen.scss'

interface CreateSchemeScreenProps {}

export const CreateSchemeScreen: React.FC = () => {
  const {
    createSchemeData,
    onChange,
    currentStep,
    setCurrentStep,
    steps,
    onClose,
    selectedProduct,
  } = useCreateScheme();

  return (
    <div className="create-scheme-screen">
      <CreateSchemeHeader
        currentStep={currentStep}
        getPrimaryButtonStatus={() => true}
        steps={steps}
        onClose={onClose}
        setCurrentStep={setCurrentStep}
      />
      <CreateSchemeDetails
        createSchemeData={createSchemeData}
        onChange={onChange}
        selectedProduct={selectedProduct}
        currentStep={currentStep}
      />
    </div>
  );
};
