import React from 'react';
import './header-steps.scss';

const steps = [
  { id: 1, label: 'Add Customer' },
  { id: 2, label: 'Assign CFAs' },
  { id: 3, label: 'Assign Routes' },
  { id: 4, label: 'Beat Plans' },
];

export const HeaderWithSteps: React.FC = () => {
  return (
    <div className="header-steps-container">
      {steps.map((step) => {
        return (
          <div key={step?.id}>
            <div className="header-steps-container__step-circle">
              <div className="header-steps-container__label font-semibold">
                {step.id}
              </div>
            </div>
            {step.id < steps.length && (
              <div className="header-steps--divider" />
            )}
            <div className="header-steps-container__label step-label font-semibold">
              {step.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
