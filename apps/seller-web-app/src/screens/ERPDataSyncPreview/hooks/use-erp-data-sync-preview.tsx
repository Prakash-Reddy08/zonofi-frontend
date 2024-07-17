import { useState } from 'react';

export const useERPDataSyncPreview = () => {
  type ActiveStep = 'Column Mapping' | 'Customers' | 'Products' | 'Invoices';

  const [activeStep, setActiveStep] = useState<ActiveStep>('Column Mapping');
  const steps = ['Column Mapping', 'Customers', 'Products', 'Invoices'];

  return { steps, activeStep, setActiveStep };
};
