import React from 'react';
import {
  dispatch,
  updateIsTourActive,
  updateActiveTourTooltipIndex,
  updateActiveTourModuleIndex,
  updateActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, SHARED_PNGS } from '@zonofi/shared';
import {
  mainChecklistItems,
  RedirectChecklistRoutes,
} from '../constants/checklist-card-constants';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { ZoButton } from '@zonofi/zo-components';
import { useChecklistCards } from './useChecklistCards';

export const ChecklistCards: React.FC<{
  setIsWabaSetupDrawerOpen: (val: boolean) => void;
}> = ({ setIsWabaSetupDrawerOpen }) => {
  const { completionStatus, toKebabCase } = useChecklistCards(
    setIsWabaSetupDrawerOpen,
    setIsWabaSetupDrawerOpen
  );

  const navigate = useNavigate();
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);

  return (
    <div className="home-screen-new-container-body-steps">
      {mainChecklistItems?.map((item, idx) => {
        console.log('testing checklist-items from map : ', item);

        return (
          <div
            key={idx}
            className={`${
              activeTourModuleIndex === idx
                ? 'border-container-selected'
                : 'border-container'
            }`}
          >
            <div
              className={`home-screen-new-container-body-steps-item`}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <div className="home-screen-new-container-body-steps-item-body">
                <span className="home-screen-new-container-body-steps-item-body-label">
                  Step {idx + 1}
                </span>

                <div className="home-screen-new-container-body-steps-item-body-container">
                  <img
                    src={SHARED_PNGS[item?.imageKey]}
                    alt=""
                    className="home-screen-new-container-body-steps-item-body-container-image"
                  />
                  <div className="home-screen-new-container-body-steps-item-body-container-text">
                    <span className="home-screen-new-container-body-steps-item-body-container-text-heading primary-font-semibold">
                      {item?.name}
                    </span>
                    <span className="home-screen-new-container-body-steps-item-body-container-text-subheading">
                      {item?.description}
                    </span>
                  </div>
                </div>
              </div>

              <ZoButton
                label={
                  completionStatus[item?.name] ? 'Completed' : item?.buttonName
                }
                onClick={async (e) => {
                  e.stopPropagation();
                  dispatch(updateIsTourActive(true));
                  dispatch(updateActiveTourTooltipIndex(0));
                  dispatch(updateActiveTourModuleIndex(idx));
                  activeTourModuleIndex !== idx &&
                    dispatch(updateActiveChecklistItemIndex(0));

                  if (item?.name === 'Set Up WABA') {
                    console.log('setting waba setup drawer open 87555');
                    setIsWabaSetupDrawerOpen(true);
                  } else if (
                    _.startCase(item.name) in RedirectChecklistRoutes
                  ) {
                    console.log('navigating to : 87555', item?.name);
                    navigate(
                      RedirectChecklistRoutes[_.startCase(item.name)].route
                    );
                  }
                }}
                startIcon={
                  completionStatus[item.name] && (
                    <SHARED_SVGS.ChecklistCompletedComp
                      width={20}
                      height={20}
                    />
                  )
                }
                className={`home-screen-new-container-body-steps-item-button primary-font-semibold ${toKebabCase(
                  item?.name
                )} ${activeTourModuleIndex === idx ? 'button-selected' : ''} ${
                  completionStatus[item?.name] ? 'button-completed' : ''
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
