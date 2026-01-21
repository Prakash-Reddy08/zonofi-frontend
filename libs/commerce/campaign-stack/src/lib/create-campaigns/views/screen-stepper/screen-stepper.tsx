import React, { useContext } from 'react';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import './screen-stepper.scss';

interface ScreenStepperProps {
  steps: string[];
  activeStep: string;
  setCurrentStep?: (val: string) => void;
  isEditFlow?: boolean;
}

export const ScreenStepper: React.FC<ScreenStepperProps> = ({
  steps,
  activeStep,
  setCurrentStep,
  isEditFlow,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="screen-stepper-v2"
      style={{
        fontSize: 16,
        ...theme.fontConfig.semiBold,
      }}
    >
      {steps?.map((step, index) => {
        const getClasses = () => {
          if (activeStep === step) {
            return {
              circle: 'screen-stepper-step-circle-active',
              text: 'screen-stepper-step-text-active',
              divider: 'screen-stepper-step-divider-active',
            };
          }
          if (index < steps?.map((i) => i)?.indexOf(activeStep) || isEditFlow) {
            return {
              circle: 'screen-stepper-step-circle-completed',
              text: 'screen-stepper-step-text-completed',
              divider: 'screen-stepper-step-divider-completed',
            };
          }
          return {
            circle: 'screen-stepper-step-circle-inactive',
            text: 'screen-stepper-step-text-inactive',
            divider: 'screen-stepper-step-divider-inactive',
          };
        };
        const isClickable =
          isEditFlow || index < steps?.map((i) => i)?.indexOf(activeStep);
        return (
          <>
            <div
              className={`screen-stepper-step-circle ${getClasses()?.circle}`}
              style={{ cursor: isClickable ? 'pointer' : 'default' }}
              onClick={() => {
                if (isClickable) {
                  setCurrentStep && setCurrentStep(step);
                }
              }}
            >
              <span style={{ ...theme.fontConfig.semiBold, fontSize: '12px' }}>
                {index + 1}{' '}
              </span>
            </div>
            <span
              className={`screen-stepper-step-text screen-stepper-step-text-1  ${
                getClasses()?.text
              }`}
              onClick={() => {
                if (isClickable) {
                  setCurrentStep && setCurrentStep(step);
                }
              }}
              style={{ cursor: isClickable ? 'pointer' : 'default' }}
            >
              {step}
            </span>
            {steps?.length !== index + 1 && (
              <div
                className={getClasses().divider}
                style={{ cursor: isClickable ? 'pointer' : 'default' }}
                onClick={() => {
                  if (isClickable) {
                    setCurrentStep && setCurrentStep(step);
                  }
                }}
              />
            )}
          </>
        );
      })}
    </div>
  );
};
