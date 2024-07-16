import React, { useContext, useState } from 'react';
import { ScreenStepper, ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/seller-components';
import './erp-data-sync-preview.scss';

interface ERPDataSyncPreviewProps {
  onBack: () => any;
}

export type ActiveStep =
  | 'Column Mapping'
  | 'Customers'
  | 'Products'
  | 'Invoices';

export const ERPDataSyncPreview: React.FC<ERPDataSyncPreviewProps> = ({
  onBack,
}) => {
  const { theme } = useContext(ThemeContext);
  const [activeStep, setActiveStep] = useState<ActiveStep>('Column Mapping');
  const steps = ['Column Mapping', 'Customers', 'Products', 'Invoices'];

  return (
    <div className="erp-data-sync-preview">
      <div className="erp-sync-preview-header">
        <div
          className="erp-sync-preview-back-section"
          style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
          onClick={onBack}
        >
          <img src={SVGS.BackArrowLT} height={14} width={14} />
          Back
        </div>
        <div>
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
        <div></div>
      </div>
      <div className="erp-sync-preview-body"></div>
    </div>
  );
};
