import React from 'react';
import { useUploadOrderFlow } from './hooks/upload-order-flow';
import { ScreenStepper, SHARED_SVGS } from '@zonofi/shared';
import { UploadOrder } from './upload-order';
import './upload-order-flow.scss';
export const UploadOrderFlow = () => {
  const {
    activeStep,
    setActiveStep,
    setSteps,
    steps,
    onFileUpload,
    onClickBack,
    uploadFileResponse,
  } = useUploadOrderFlow();
  return (
    <div className="upload-order-flow">
      <div className="upload-order-flow-navigator">
        <div
          className="upload-order-flow-navigator-left primary-font-semibold"
          onClick={onClickBack}
        >
          <img src={SHARED_SVGS.LeftArrow} alt="" /> Back
        </div>
        <div className="upload-order-flow-navigator-right">
          <ScreenStepper activeStep={activeStep} steps={steps} />
        </div>
      </div>
      <div className="upload-order-flow-content">
        {activeStep === 'Upload File' ? (
          <div className="upload-order-file">
            <UploadOrder
              onUpload={onFileUpload}
              isUploading={uploadFileResponse?.isLoading}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};
