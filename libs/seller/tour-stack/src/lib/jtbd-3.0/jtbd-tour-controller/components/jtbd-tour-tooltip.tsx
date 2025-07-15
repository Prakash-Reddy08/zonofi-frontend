import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { TooltipRenderProps } from 'react-joyride';
import { arrowDirectionMap } from '../constants';

export const JTBDTourTooltip: React.FC<TooltipRenderProps> = ({
  step,
  primaryProps,
  tooltipProps,
  backProps,
  skipProps,
}) => {
  return (
    step?.content && (
      <div
        className={`jtbd-tour-guide-popup-container ${
          !step?.data?.showBorder && step?.data?.tooltip && 'tooltip'
        }`}
        {...tooltipProps}
        style={{
          maxWidth: step?.data?.maxWidth || '306px',
          ...(step?.data?.image ? { padding: '32px 24px' } : {}),
        }}
      >
        {step?.data?.showStrip && (
          <div className="jtbd-tour-guide-popup-container-border" />
        )}
        {step?.data?.image && (
          <img src={step?.data?.image} alt="" className="tooltip-image" />
        )}
        <div
          className="content-wrapper"
          style={{
            ...(step?.data?.image
              ? { flexDirection: 'row', alignItems: 'center' }
              : {}),
          }}
        >
          {step?.content}
          {!step?.data?.tooltip && (
            <div
              className={`jtbd-tour-guide-popup-container-button${
                step?.data?.secondaryButton ? 's' : ''
              }`}
            >
              {step?.data?.secondaryButton && (
                <ZoButton
                  className="primary-font-semibold jtbd-tour-guide-popup-container-buttons-primary"
                  label={step?.data?.secondaryBtnText}
                  onClick={(e) => {
                    step?.data?.secondaryBtnClick();
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '14px',
                    lineHeight: '20px',
                    background: '#32A7E8',
                    color: '#FFFFFF',
                  }}
                />
              )}
              <div className={`jtbd-tour-guide-popup-container-buttons-group`}>
                {step?.data?.buttonName !== 'Skip' && (
                  <ZoButton
                    onClick={(e) => {
                      // primaryProps?.onClick(e);
                      step?.data?.onClick?.(
                        e,
                        primaryProps,
                        backProps,
                        skipProps
                      );
                    }}
                    className="primary-font-semibold jtbd-tour-guide-popup-container-buttons-primary"
                    disabled={false}
                    label={
                      step?.data?.buttonName ? step?.data?.buttonName : 'Next'
                    }
                    style={{
                      padding: '6px 12px',
                      borderRadius: '4px',
                      fontSize: '14px',
                      lineHeight: '20px',
                      background: '#32A7E8',
                      color: '#FFFFFF',
                    }}
                  />
                )}
                {step?.data?.buttonName === 'Skip' && (
                  <ZoButton
                    onClick={(e) => {
                      step?.data?.onSkipClick(
                        e,
                        primaryProps,
                        backProps,
                        skipProps
                      );
                    }}
                    className="primary-font-semibold jtbd-tour-guide-popup-container-buttons-primary"
                    disabled={false}
                    label={'Skip'}
                    style={{
                      padding: '6px 12px',
                      fontSize: '14px',
                      background: 'transparent',
                      lineHeight: '20px',
                      color: '#32A7E8',
                      border: '1px solid #32A7E8',
                    }}
                  />
                )}
                {step?.data?.editButton && (
                  <ZoButton
                    onClick={async (e) => {
                      await step?.data?.onEditClick(
                        e,
                        primaryProps,
                        backProps,
                        skipProps
                      );
                    }}
                    className="primary-font-semibold jtbd-tour-guide-popup-container-buttons-primary"
                    disabled={false}
                    label={'Edit'}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '4px',
                      fontSize: '14px',
                      lineHeight: '20px',
                      background: '#32A7E8',
                      color: '#FFFFFF',
                    }}
                    endIcon={
                      <SHARED_SVGS.EditIcon
                        color="white"
                        width={20}
                        height={20}
                      />
                    }
                  />
                )}
              </div>
              {step?.data?.tooltipButton && step?.data?.tooltip && (
                <span
                  onClick={(e) => {
                    step?.data?.onTooltipClick(
                      e,
                      primaryProps,
                      backProps,
                      skipProps
                    );
                  }}
                  className="primary-font-semibold jtbd-tour-guide-popup-container-buttons-secondary"
                >
                  {step?.data?.tooltipButton}
                </span>
              )}
            </div>
          )}
          {step?.data?.tooltipButton && (
            <span
              className="primary-font-semibold jtbd-tour-guide-popup-container-buttons-tooltip"
              onClick={(e) =>
                step?.data?.onTooltipClick(
                  e,
                  primaryProps,
                  backProps,
                  skipProps
                )
              }
            >
              {step?.data?.tooltipButton}
            </span>
          )}
          {step?.data?.arrowDirection && (
            <div
              className="arrow-container"
              style={{ ...arrowDirectionMap[step?.data?.arrowDirection] }}
            />
          )}
        </div>
      </div>
    )
  );
};
