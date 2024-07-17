import React, { useState } from 'react';
import Invoices from '../views/invoices';

export const useERPDataSyncPreview = () => {
  type ActiveStep = 'Column Mapping' | 'Customers' | 'Products' | 'Invoices';

  const [activeStep, setActiveStep] = useState<ActiveStep>('Products');
  const steps = ['Column Mapping', 'Customers', 'Products', 'Invoices'];

  const getActiveStep = (activeStep: ActiveStep) => {
    switch (activeStep) {
      case 'Column Mapping':
        return <div></div>;
      case 'Customers':
        return <div></div>;
      case 'Products':
        return <div></div>;
      case 'Invoices':
        return <Invoices />;
      default:
        return <div></div>;
    }
  };

  return { steps, activeStep, setActiveStep, getActiveStep };
};
