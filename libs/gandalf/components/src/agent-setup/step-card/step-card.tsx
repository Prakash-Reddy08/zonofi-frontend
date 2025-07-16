import { StepObject } from '@zonofi/gandalf-utilities';
import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import './step-card.scss';
import { SVGS } from '../../assets';

interface StepCardProps {
  step: StepObject;
}

export const StepCard: React.FC<StepCardProps> = ({ step }) => {
  return (
    <div
      className={`step-card ${
        step.isSelected ? 'selected-step-card' : ''
      } primary-font-regular`}
      onClick={step.onStepClick}
    >
      <div className="step-card-header">
        <span className="step-card-header-label primary-font-semibold">{`STEP ${step.stepNo}`}</span>
        {/* <div className="step-card-header-tasks">
          <span className="step-card-header-tasks-identifier"></span>
          <span className="step-card-header-tasks-count">{`${step.completedTasks}/${step.totalTasks} TASKS`}</span>
        </div> */}
      </div>
      <div className="step-card-body">
        <img src={step.image} alt="" className="step-card-body-left" />
        <div className="step-card-body-right">
          <span className="step-card-body-right-heading primary-font-semibold">
            {step.heading}
          </span>
          <span className="step-card-body-right-description">
            {step.description}
          </span>
        </div>
      </div>
      <ZoButton
        onClick={step.onBtnClick}
        label={step.btnText}
        className={`step-card-button ${
          step?.isCompleted ? 'step-card-button-completed' : ''
        }`}
        startIcon={
          step?.isCompleted && (
            <img
              src={SVGS.CompletedIconComp}
              width={20}
              height={20}
              alt="completed"
            />
          )
        }
      />
    </div>
  );
};
