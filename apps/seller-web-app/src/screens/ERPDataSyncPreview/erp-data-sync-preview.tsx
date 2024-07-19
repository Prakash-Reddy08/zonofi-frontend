import React, { useContext } from 'react';
import { ScreenStepper, ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/seller-components';
import { useERPDataSyncPreview } from './hooks/use-erp-data-sync-preview';
import './erp-data-sync-preview.scss';

interface ERPDataSyncPreviewProps {
  onBack: () => any;
}

export const ERPDataSyncPreview: React.FC<ERPDataSyncPreviewProps> = ({
  onBack,
}) => {
  const { theme } = useContext(ThemeContext);

  const {
    steps,
    activeStep,
    setActiveStep,
    getActiveStep,
    erpData,
    setErpData,
    onContinue,
    onSkipStep,
  } = useERPDataSyncPreview();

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
      <div
        className="erp-sync-preview-body"
        style={{
          backgroundColor: activeStep === 'Column Mapping' ? 'initial' : '#fff',
        }}
      >
        {getActiveStep(activeStep)}
      </div>
    </div>
  );
};
