import React, { useContext } from 'react';
import { ScreenStepper, ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/seller-components';
import {
  ActiveStep,
  useERPDataSyncPreview,
} from './hooks/use-erp-data-sync-preview';
import './erp-data-sync-preview.scss';
import Invoices from './views/invoices';

interface ERPDataSyncPreviewProps {
  onBack: () => any;
}

export const ERPDataSyncPreview: React.FC<ERPDataSyncPreviewProps> = ({
  onBack,
}) => {
  const { theme } = useContext(ThemeContext);

  const { steps, activeStep, setActiveStep } = useERPDataSyncPreview();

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

  return (
    <div className="erp-data-sync-preview">
      <div className="erp-sync-preview-header">
        <div
          className="erp-sync-preview-back-section"
          style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
          onClick={onBack}
        >
          <img alt="back-btn" src={SVGS.BackArrowLT} height={14} width={14} />
          Back
        </div>
        <div>
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
        <div></div>
      </div>
      <div className="erp-sync-preview-body">{getActiveStep(activeStep)}</div>
    </div>
  );
};
