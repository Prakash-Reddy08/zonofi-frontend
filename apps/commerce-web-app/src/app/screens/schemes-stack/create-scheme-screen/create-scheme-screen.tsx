import React from 'react';
import { useCreateScheme } from '../hooks/useCreateScheme';
import {
  CreateSchemeDetails,
  CreateSchemeHeader,
} from '@zonofi/commerce-schemes-stack';
import './create-scheme-screen.scss';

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
    getPrimaryButtonStatus,
    fromSchemes,
    setSelectedProductId,
    selectedProductId,
    fromSchemeEdit,
    schemeFormRef,
    handleNextClick,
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
        fromSchemeEdit={fromSchemeEdit}
        handleNextClick={handleNextClick}
      />
      <CreateSchemeDetails
        createSchemeData={createSchemeData}
        onChange={onChange}
        fromSchemes={fromSchemes}
        selectedProduct={selectedProduct}
        currentStep={currentStep}
        setSelectedProductId={setSelectedProductId}
        selectedProductId={selectedProductId}
        fromSchemeEdit={fromSchemeEdit}
        schemeFormRef={schemeFormRef}
      />
    </div>
  );
};
