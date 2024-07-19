import React, { useMemo, useState } from 'react';
import { ColumnMapping, Customers, Invoices } from '../views';
import { ActiveStep, ERPData } from '../model';
import { ProductData, dummyCustomers, dummyInvoices } from '../dummydata';
import Products from '../views/products';

export const useERPDataSyncPreview = () => {
  const [erpData, setErpData] = useState<ERPData>({
    customers: [...dummyCustomers],
    products: [...ProductData],
    invoices: [...dummyInvoices],
  });
  const [activeStep, setActiveStep] = useState<ActiveStep>('Customers');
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

  const onMapColumns = () => {
    setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
  };

  const updateErpData = (updatedData: ERPData) => {
    setErpData(updatedData);
  };

  const isMapColumnDisable = useMemo(() => {
    return false;
  }, []);

  const getActiveStep = (activeStep: ActiveStep) => {
    switch (activeStep) {
      case 'Column Mapping':
        return (
          <ColumnMapping
            onMapColumns={onMapColumns}
            isMapColumnDisable={isMapColumnDisable}
          />
        );
      case 'Customers':
        return (
          <Customers
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
          />
        );
      case 'Products':
        return (
          <Products
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
          />
        );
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
