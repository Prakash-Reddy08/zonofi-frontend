import React, { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  dispatch,
  updateIsTourActive,
  updateActiveChecklistItemIndex,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import _ from 'lodash';
import { mainChecklistItems, redirectChecklistRoutes } from '../constants';
import { useTourCompletionModal } from '../hooks/use-tour-completion-modal';

export const TourCompletionModal: React.FC = () => {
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
    completeCurrentTour, // Add this to your hook
  } = useTourCompletionModal();

  const visibleCards = cardStack.filter((item) => !completionStatus[item.name]);

  const getCardStyle = (index: number) => {
    const isTop = index === 0; // First visible card is always top
    const isCompleted = completionStatus[cardStack[index].name];

    return {
      zIndex: visibleCards.length - index,
      left: `${index * 75}px`,
      transition: isAnimating ? 'all 0.6s ease' : 'none',
      transform: isTop ? 'scale(1)' : 'scale(0.95)',
      opacity: isTop ? 1 : 0.7,
      filter: isTop ? 'none' : 'blur(2px)',
      pointerEvents: isTop ? 'auto' : 'none',
      ...(isCompleted && {
        transform: 'translateX(-100px) scale(0.9)',
        opacity: 0,
      }),
    };
  };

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
              Explore {restartJourney} Journey Again
            </span>
          )}
        </div>
      </div>
      <span className="primary-font-semibold modal-container-joyride-description">
        Or click below to start with Manage Catalogue Listing
      </span>
      <div className="modal-container-joyride-card-stack-container">
        {cardStack?.map((item, idx) => {
          const isTop =
            (idx - topCardIndex + cardStack.length) % cardStack.length === 0;
          const isCompleted = completionStatus[item.name];

          return (
            <div
              key={`${item.name}-${idx}`}
              className={`card-stack-item ${isTop ? 'top' : ''} ${
                isCompleted ? 'completed' : ''
              }`}
              style={getCardStyle(idx) as CSSProperties}
              onClick={(e) => {
                if (!isTop) return;
                e.stopPropagation();
                setActiveChecklistItem(idx);
              }}
            >
              <div
                className={
                  activeChecklistItem === idx
                    ? 'border-container-selected'
                    : 'border-container'
                }
              >
                <div className="home-screen-new-container-body-steps-item">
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
                    disabled={!isTop}
                    onClick={async (e) => {
                      e.stopPropagation();
                      dispatch(updateIsTourActive(true));
                      dispatch(updateActiveChecklistItemIndex(-1));
                      completeCurrentTour(); // Trigger the card transition
                      if (_.startCase(item.name) in redirectChecklistRoutes) {
                        // navigate(redirectChecklistRoutes[_.startCase(item.name)].route);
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
