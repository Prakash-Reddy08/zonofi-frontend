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
    onSubmit,
    isLoading,
    getPrimaryButtonStatus
  } = useCreateScheme();

  return (
    <div className="create-scheme-screen">
      <CreateSchemeHeader
        currentStep={currentStep}
        getPrimaryButtonStatus={getPrimaryButtonStatus}
        steps={steps}
        onClose={onClose}
        setCurrentStep={setCurrentStep}
        onSubmit={onSubmit}
        isLoading={isLoading}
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
