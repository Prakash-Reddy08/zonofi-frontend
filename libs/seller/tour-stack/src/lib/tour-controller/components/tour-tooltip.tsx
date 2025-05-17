import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import { TooltipRenderProps } from 'react-joyride';
import { useTourTooltip } from '../hooks/userTourTooltip';
import { dispatch, updateCurrentTourStepIndex } from '@zonofi/seller-rtk-store';

export const TourToolip: React.FC<TooltipRenderProps> = ({
  step,
  primaryProps,
  tooltipProps,
  backProps,
  skipProps,
}) => {
  const { currentTourStepIndex } = useTourTooltip(primaryProps, step);

  return (
    <div className="tour-guide-popup-container" {...tooltipProps}>
      {!step?.data?.tooltip && (
        <>
          <div className="tour-guide-popup-container-border" />
          <div className="tour-guide-popup-container-header">
            <span className="primary-font-semibold tour-guide-popup-container-header-steps">
              STEP {step?.data?.step}/{step?.data?.totalSteps}
            </span>
            <div className="tour-guide-popup-container-header-close">
              <CustomSvg
                svg={SHARED_SVGS.ChecklistCloseComp}
                colors={{ fill: '#8C8C8C' }}
                width={20}
                height={20}
              />
            </div>
          </div>
        </>
      )}
      {step?.content}
      {!step?.data?.tooltip && (
        <div
          className={`tour-guide-popup-container-button${
            step?.data?.goBack ? 's' : ''
          }`}
        >
          {step?.data?.goBack && (
            <span
              onClick={(e) => {
                backProps?.onClick(e);
                step?.data?.onClick?.();
              }}
              className="primary-font-semibold tour-guide-popup-container-buttons-secondary"
            >
              Back
            </span>
          )}
          {step?.data?.buttonName !== 'Skip' && (
            <ZoButton
              onClick={(e) => {
                primaryProps?.onClick(e);
                step?.data?.onClick?.();
              }}
              className="primary-font-semibold tour-guide-popup-container-buttons-primary"
              disabled={false}
              label={step?.data?.buttonName ? step?.data?.buttonName : 'Next'}
              style={{
                padding: '12px 16px',
                borderRadius: '4px',
                fontSize: '14px',
                lineHeight: '20px',
                background: '#32A7E8',
                color: '#FFFFFF',
              }}
              endIcon={
                <CustomSvg
                  svg={
                    step?.data?.endIcon
                      ? step?.data?.endIcon
                      : SHARED_SVGS.RightArrowComp
                  }
                  colors={{ fill: 'white' }}
                  width={20}
                  height={20}
                />
              }
            />
          )}
          {step?.data?.buttonName === 'Skip' && (
            <ZoButton
              onClick={(e) => {
                console.log(
                  'currrentTourStepIndex: ',
                  currentTourStepIndex,
                  ' steps to skip : ',
                  step?.data?.stepsToSkip
                );
                dispatch(
                  updateCurrentTourStepIndex(
                    currentTourStepIndex + step.data.stepsToSkip!
                  )
                );
              }}
              className="primary-font-semibold tour-guide-popup-container-buttons-primary"
              disabled={false}
              label={'Skip'}
              style={{
                padding: '12px 16px',
                borderRadius: '4px',
                fontSize: '14px',
                lineHeight: '20px',
                background: '#32A7E8',
                color: '#FFFFFF',
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};
