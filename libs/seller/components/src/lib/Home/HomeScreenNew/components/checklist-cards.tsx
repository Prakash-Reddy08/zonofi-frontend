import React, { useEffect } from 'react';
import {
  dispatch,
  updateIsTourActive,
  updateActiveTourTooltipIndex,
  updateActiveTourModuleIndex,
  updateActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  useAppSelector,
  getActiveChecklistItemIndexDB,
  tourChecklistToModuleMap,
  getTourDataFromFirbase,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, SHARED_PNGS, ConditionalWrapper } from '@zonofi/shared';
import {
  mainChecklistItems,
  RedirectChecklistRoutes,
} from '../constants/checklist-card-constants';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { ZoButton, ZoTooltip } from '@zonofi/zo-components';
import { useChecklistCards } from './useChecklistCards';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export const ChecklistCards: React.FC = () => {
  const { completionStatus, toKebabCase } = useChecklistCards();

  const navigate = useNavigate();
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const activeChecklistItemIndexDB = useAppSelector(
    getActiveChecklistItemIndexDB
  );
  const allowedChecklistModule =
    activeChecklistItemIndexDB === 0
      ? 0
      : tourChecklistToModuleMap?.findIndex((i) =>
          i?.includes(activeChecklistItemIndexDB)
        );

  console.log('active tour module index', activeTourModuleIndex);

  useEffect(() => {
    const isAllStepsCompleted = mainChecklistItems.every((item) =>
      item.checklistItems.every((orderId) => {
        const checklist = tourDataFromFirebase.find((c) => c.order === orderId);
        return checklist?.status === 'completed';
      })
    );

    if (isAllStepsCompleted) {
      localStorage.setItem('hasCompletedAllSteps', 'true');
    }
  }, [tourDataFromFirebase]);

  return (
    <div className="home-screen-new-container-body-steps">
      {mainChecklistItems?.map((item, idx) => {
        console.log('testing checklist-items from map : ', item);

        const progress =
          tourDataFromFirebase
            .filter((checklistItem) =>
              item.checklistItems?.includes(checklistItem.order)
            )
            ?.filter((checklistItem) => checklistItem.status === 'completed')
            ?.length || 0;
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
                <div className="home-screen-new-container-body-steps-item-body-header">
                  <span className="home-screen-new-container-body-steps-item-body-header-label">
                    Step {idx + 1}
                  </span>
                  <div className="home-screen-new-container-body-steps-item-body-header-progress">
                    <CircularProgressbar
                      value={(progress / item?.checklistItems?.length) * 100}
                      strokeWidth={20}
                      styles={{
                        ...buildStyles({
                          strokeLinecap: 'butt',
                          pathColor: '#32A7E8',
                          trailColor: '#D9D9D9',
                          pathTransition: 'stroke-dashoffset 0.5s ease',
                        }),
                        root: {
                          width: '16px',
                          height: '16px',
                        },
                      }}
                      className="home-screen-new-container-body-steps-item-body-header-progress-bar"
                    />
                    <span className="primary-font-semibold home-screen-new-container-body-steps-item-body-header-progress-label">
                      {progress}/{item?.checklistItems?.length} TASK
                      {(progress > 1 || progress === 0) && 'S'}
                    </span>
                  </div>
                </div>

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

              <ConditionalWrapper
                condition={idx > 0 && idx > allowedChecklistModule}
                wrapper={(children) => (
                  <ZoTooltip
                    title={
                      <span className="primary-font-regular">
                        Complete{' '}
                        <span className="primary-font-semibold">
                          "Step {idx}"
                        </span>{' '}
                        to enable{' '}
                        <span className="primary-font-semibold">
                          "Step {idx + 1}"
                        </span>
                      </span>
                    }
                    placement="bottom"
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                      }}
                    >
                      {children}
                    </div>
                  </ZoTooltip>
                )}
              >
                <ZoButton
                  label={
                    completionStatus[item?.name]
                      ? 'Completed'
                      : item?.buttonName
                  }
                  disabled={idx > allowedChecklistModule}
                  onClick={async (e) => {
                    e.stopPropagation();
                    dispatch(updateIsTourActive(true));
                    dispatch(updateActiveTourTooltipIndex(0));
                    dispatch(updateActiveTourModuleIndex(idx));
                    dispatch(
                      updateActiveChecklistItemIndex(
                        item?.initialChecklistItemToBeActive
                      )
                    );

                    if (_.startCase(item.name) in RedirectChecklistRoutes) {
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
                  )} ${
                    activeTourModuleIndex === idx ? 'button-selected' : ''
                  } ${completionStatus[item?.name] ? 'button-completed' : ''}`}
                />
              </ConditionalWrapper>
            </div>
          </div>
        );
      })}
    </div>
  );
};
