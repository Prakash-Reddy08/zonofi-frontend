import React from 'react';
import {
  CustomSvg,
  globalStyles,
  Hoverable,
  SHARED_SVGS,
} from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import {
  dispatch,
  updateSearchActive,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';

import _ from 'lodash';
import { ScreenStepper } from '@zonofi/shared';

interface CampaignHeaderProps {
  steps?: string[];
  currentStep: string;
  onClick?: () => void;
  onClose: () => void;
  error: string;
  onCloseDrawer?: () => void;
  setCurrentStep?: React.Dispatch<React.SetStateAction<string>>;
  getPrimaryButtonStatus: () => boolean;
}
export const CreateSchemeHeader: React.FC<CampaignHeaderProps> = ({
  steps,
  currentStep,
  onClick,
  onClose,
  onCloseDrawer,
  setCurrentStep,
  getPrimaryButtonStatus,
}) => {
  const renderColseIcon = () => (
    <Hoverable>
      {(isHovered) => (
        <div
          className="create-scheme-header-coin-close-btn"
          style={{ backgroundColor: isHovered ? '#ebf6fd' : 'transparent' }}
          onClick={() => {
            onCloseDrawer && onCloseDrawer();
            onClose();
            dispatch(updateSearchActive(false));
            dispatch(updateSearchKey(''));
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
            <div className="create-scheme-header-back-icon-header">
              {currentStep !== 'Details' ? (
                <img
                  alt="back-btn"
                  src={SHARED_SVGS.LeftArrowIcon}
                  height={'20px'}
                  width={'20px'}
                  onClick={() => {
                      onClick && onClick();
                  }}
                  style={{
                    cursor: 'pointer',
                  }}
                />
              ) : (
                renderColseIcon()
              )}

              <GetString
                text="Create Scheme"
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
          text: currentStep === 'Details' ? 'Next' : 'Publish Scheme',
          onClick: () => {
            if (currentStep === 'Details') {
            } else {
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
