import React from 'react';
import {
  CustomSvg,
  globalStyles,
  Hoverable,
  SHARED_SVGS,
} from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';

import _ from 'lodash';
import { ScreenStepper } from '@zonofi/shared';

interface CampaignHeaderProps {
  steps: string[];
  currentStep: string;
  onClose: () => void;
  setCurrentStep: React.Dispatch<React.SetStateAction<string>>;
  getPrimaryButtonStatus: () => boolean;
  onSubmit: () => void;
  isLoading: boolean;
  fromSchemeEdit: boolean;
  handleNextClick: () => void;
}
export const CreateSchemeHeader: React.FC<CampaignHeaderProps> = ({
  steps,
  currentStep,
  onClose,
  setCurrentStep,
  getPrimaryButtonStatus,
  onSubmit,
  isLoading,
  fromSchemeEdit,
  handleNextClick,
}) => {
  const renderColseIcon = () => (
    <Hoverable>
      {(isHovered) => (
        <div
          className="create-scheme-header-close-btn"
          style={{ backgroundColor: isHovered ? '#ebf6fd' : 'transparent' }}
          onClick={() => {
            onClose && onClose();
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS.CrossIconComponent}
            colors={{ fill: isHovered ? '#32A7E8' : '#000000' }}
          />
        </div>
      )}
    </Hoverable>
  );
  return (
    <div className="create-scheme-header">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          width: '75%',
        }}
      >
        <>
          <div className="create-scheme-header-back-icon">
            {currentStep !== 'Details' ? (
              <img
                alt="back-btn"
                src={SHARED_SVGS.LeftArrowIcon}
                height={'20px'}
                width={'20px'}
                onClick={() => {
                  setCurrentStep(steps[steps.indexOf(currentStep) - 1]);
                }}
                style={{
                  cursor: 'pointer',
                }}
              />
            ) : (
              renderColseIcon()
            )}

            <GetString
              text={fromSchemeEdit ? 'Edit Scheme' : 'Create Scheme'}
              fontSize="16px"
              fontStyle="semibold"
            />
          </div>
          <ScreenStepper
            steps={steps ?? []}
            activeStep={currentStep ?? ''}
            setCurrentStep={(val: string) => {
              setCurrentStep && setCurrentStep(val);
            }}
          />
        </>
      </div>

      <DualButton
        primary={{
          text:
            currentStep === 'Details'
              ? 'Next'
              : fromSchemeEdit
                ? 'Save'
                : 'Publish Scheme',
          onClick: () => {
            if (currentStep === 'Details') {
              setCurrentStep(steps[steps.indexOf(currentStep) + 1]);
              handleNextClick();
            } else {
              onSubmit && onSubmit();
              handleNextClick();
            }
          },
          styles: { padding: '0px 16px' },
          showArrow: currentStep === 'Details' ? true : false,
          isSendButton: currentStep === 'Config and Publish' ? true : false,
          font: 'semibold',
          borderRadius: '4px',
          disabled: !getPrimaryButtonStatus(),
          backgroundColor: !getPrimaryButtonStatus() ? '#7EC8F1' : '#32A7E8',
        }}
        secondary={undefined}
      />
    </div>
  );
};
