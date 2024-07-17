import React, { useState } from 'react';
import { ColumnMapping, Customers, Invoices } from '../views';
import { ActiveStep, ERPData } from '../model';
import { dummyCustomers } from '../dummydata';

export const useERPDataSyncPreview = () => {
  const [erpData, setErpData] = useState<ERPData>({
    customers: [...dummyCustomers],
    products: [],
    invoices: [],
  });
  const [activeStep, setActiveStep] = useState<ActiveStep>('Customers');
  const steps = ['Column Mapping', 'Customers', 'Products', 'Invoices'];

  const getActiveStep = (activeStep: ActiveStep) => {
    switch (activeStep) {
      case 'Column Mapping':
        return <ColumnMapping />;
      case 'Customers':
        return <Customers erpData={erpData} />;
      case 'Products':
        return <div></div>;
      case 'Invoices':
        return <Invoices />;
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
  };
};
