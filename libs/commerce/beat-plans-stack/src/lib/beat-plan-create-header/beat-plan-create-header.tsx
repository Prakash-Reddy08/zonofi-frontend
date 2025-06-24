import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useLocation } from 'react-router-dom';
import '../beat-plan-container/beat-plan-container.scss';
import { getNavigateFunctions, useAppSelector } from '@zonofi/seller-rtk-store';
import { ArrowBackIos } from '@mui/icons-material';

interface BeatPlanCreateHeaderProps {
  onCreateBeatPlan: () => void;
  isUpdate: boolean;
  onUpdateBeatPlan: () => void;
}

export const BeatPlanCreateHeader: React.FC<BeatPlanCreateHeaderProps> = ({
  onCreateBeatPlan,
  onUpdateBeatPlan,
  isUpdate,
}) => {
  const location = useLocation();
  const lastSegment = location.pathname.split('/').filter(Boolean).pop();

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const goToBeatPlans = () => {
    navigateFunctions.navigateToBeatPlans();
  };

  return (
    <div className="beat-plan-headers-container">
      <div className="beat-plan-headers-container-left">
        <div
          onClick={goToBeatPlans}
          style={{ cursor: 'pointer', marginTop: 5 }}
        >
          <ArrowBackIos fontSize="small" />
        </div>
        <span className=".primary-font-regular primary-font-semibold">
          {isUpdate
            ? 'Edit Beat Plan'
            : `Create Beat Plan By ${
                lastSegment === 'route' ? 'Route' : 'Customers'
              }`}
        </span>
      </div>
      <div className="beat-plan-headers-container-right">
        <ZoButton
          onClick={goToBeatPlans}
          label={'Cancel'}
          className="beat-plan-headers-container-right-cancel  primary-font-regular"
        />
        <ZoButton
          onClick={() => {
            if (isUpdate) {
              onUpdateBeatPlan();
            } else {
              onCreateBeatPlan();
            }
          }}
          label={isUpdate ? 'Save' : 'Create'}
          className="beat-plan-headers-container-right-save primary-font-regular"
        />
      </div>
    </div>
  );
};
