import React, { useState } from 'react';
import { ColumnMapping, Customers, Invoices } from '../views';
import { ActiveStep, ERPData } from '../model';
import { dummyCustomers, dummyInvoices } from '../dummydata';
import Products from '../views/products';

export const useERPDataSyncPreview = () => {
  const [erpData, setErpData] = useState<ERPData>({
    customers: [...dummyCustomers],
    products: [],
    invoices: [...dummyInvoices],
  });
  const [activeStep, setActiveStep] = useState<ActiveStep>('Products');
  const steps: ActiveStep[] = [
    'Column Mapping',
    'Customers',
    'Products',
    'Invoices',
  ];

  const onSkipStep = () => {
    setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
  };

  const onContinue = () => {
    setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
  };

  const getActiveStep = (activeStep: ActiveStep) => {
    switch (activeStep) {
      case 'Column Mapping':
        return <ColumnMapping />;
      case 'Customers':
        return (
          <Customers
            erpData={erpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
          />
        );
      case 'Products':
        return <Products />;
      case 'Invoices':
        return <Invoices erpData={erpData} />;
      default:
        return <div></div>;
    }
  };

  return {
    steps,
    activeStep,
    setActiveStep,
    getActiveStep,
    erpData,
    setErpData,
    onSkipStep,
    onContinue,
  };
};
