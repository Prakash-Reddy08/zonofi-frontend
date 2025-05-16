import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  dispatch,
  updateActiveChecklistTaskItem,
  updateShowChecklistSidebar,
  updateExpandPanelFromHomeScreen,
  Expanded,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import _ from 'lodash';
import { mainChecklistItems, redirectChecklistRoutes } from '../constants';
import { useTourCompletionModal } from '../hooks/use-tour-completion-modal';

export const TourCompletionModal: React.FC<{
  openModalWithChecklistCompletionStatus: any;
}> = ({ openModalWithChecklistCompletionStatus }) => {
  const {
    currentStage,
    restartJourney,
    topCardIndex,
    cardStack,
    setActiveChecklistItem,
    completionStatus,
    activeChecklistItem,
    isAnimating,
    toKebabCase,
  } = useTourCompletionModal(openModalWithChecklistCompletionStatus);

  const navigate = useNavigate();

  return (
    <div className="modal-container-joyride">
      <div className="modal-container-joyride-header">
        <div className="modal-container-joyride-header-icon">
          <SHARED_SVGS.ChecklistCompletion width={151} height={135} />
        </div>
        <div className="primary-font-semibold modal-container-joyride-header-content">
          <span className="primary-font-semibold modal-container-joyride-header-content-title">
            Stage {currentStage} Completed!
          </span>
          {currentStage && currentStage < 4 && (
            <span className="modal-container-joyride-header-content-description">
              Continue to Stage {currentStage + 1}
            </span>
          )}
          {restartJourney && (
            <span className="modal-container-joyride-header-content-restart">
              Explore {restartJourney} Again
            </span>
          )}
        </div>
      </div>
      <span className="primary-font-semibold modal-container-joyride-description">
        Or click below to start with Manage Catalogue Listing
      </span>
      <div className="modal-container-joyride-card-stack-container">
        {mainChecklistItems?.map((item, idx) => {
          console.log('testing checklist-items from map : ', item);

          const positionIndex =
            (idx - topCardIndex + cardStack.length) % cardStack.length;
          const isTop = positionIndex === 0;

          return (
            <div
              key={`${item.name}-${idx}`} // Use a unique ID if available
              className={`card-stack-item ${isTop ? 'top' : ''}`}
              style={{
                zIndex: cardStack.length - positionIndex,
                left: `${positionIndex * 75}px`,
                transition: isAnimating ? 'all 0.6s ease' : 'none',
              }}
              onClick={(e) => {
                if (!isTop) return;
                e.stopPropagation();
                setActiveChecklistItem(idx);
              }}
            >
              <div
                className={`${
                  activeChecklistItem === idx
                    ? 'border-container-selected'
                    : 'border-container'
                }`}
              >
                <div
                  className={`home-screen-new-container-body-steps-item`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveChecklistItem(idx);
                  }}
                >
                  <div className="home-screen-new-container-body-steps-item-body">
                    <span className="home-screen-new-container-body-steps-item-body-label">
                      Step {idx + 1}
                    </span>

                    <div className="home-screen-new-container-body-steps-item-body-container">
                      <img
                        src={SHARED_PNGS[item.imageKey]}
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
                    label={item?.buttonName}
                    disabled={!(topCardIndex === idx)}
                    onClick={async (e) => {
                      e.stopPropagation();
                      dispatch(updateShowChecklistSidebar(true));
                      dispatch(
                        updateExpandPanelFromHomeScreen(item?.panel as Expanded)
                      );
                      dispatch(updateActiveChecklistTaskItem(''));
                      if (_.startCase(item.name) in redirectChecklistRoutes) {
                        navigate(
                          redirectChecklistRoutes[_.startCase(item.name)].route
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
                      activeChecklistItem === idx ? 'button-selected' : ''
                    } ${
                      completionStatus[item?.name] ? 'button-completed' : ''
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
