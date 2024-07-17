import { useState } from 'react';

export type ActiveStep =
  | 'Column Mapping'
  | 'Customers'
  | 'Products'
  | 'Invoices';
export const useERPDataSyncPreview = () => {
  const [activeStep, setActiveStep] = useState<ActiveStep>('Invoices');
  const steps = ['Column Mapping', 'Customers', 'Products', 'Invoices'];

  return { steps, activeStep, setActiveStep };
};
