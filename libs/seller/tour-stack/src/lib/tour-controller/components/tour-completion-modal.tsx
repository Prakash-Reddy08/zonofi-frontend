import React, { CSSProperties, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  dispatch,
  updateIsTourActive,
  updateActiveChecklistItemIndex,
  useAppSelector,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  updateActiveTourModuleIndex,
  tourChecklistToModuleMap,
  getShowChecklistCompletionModal,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, SHARED_PNGS, ALL_ROUTES } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import _ from 'lodash';
import {
  checklistItemIndexMap,
  checklistItemToTitleMap,
  completionModalNextItemMap,
  redirectChecklistRoutes,
} from '../constants';
import { useTourCompletionModal } from '../hooks/use-tour-completion-modal';

export const TourCompletionModal: React.FC = () => {
  const {
    currentStage,
    restartJourney,
    cardStack,
    isAnimating,
    toKebabCase,
    completeCurrentTour, // Add this to your hook
    getCardSpacing,
  } = useTourCompletionModal();
  const navigate = useNavigate();
  const completedModal = useAppSelector(getShowChecklistCompletionModal) ?? 0;

  const indicesArray = cardStack?.map((_, index) => index);
  const getCardStyle = (index: number, isAnimating: boolean) => {
    const isTop = index === 0;
    const nextTop = index === 1;
    const remainingCards = indicesArray.length - 1;

    return {
      zIndex: cardStack.length - index,
      position: 'absolute',
      left: cardStack.length > 1 ? `${90 * index}px` : 'calc(50% - 140px)',
      transition: isAnimating ? 'all 0.6s ease' : 'none',
      opacity: isTop ? 1 : nextTop ? 1 : 0.7,
      filter: isTop ? 'none' : nextTop ? 'none' : 'blur(2px)',
      pointerEvents: isTop || nextTop ? 'auto' : 'none',
    };
  };
  useEffect(() => {
    completeCurrentTour(); // Trigger the card transition
  }, []);

  console.log('visibleIndices', indicesArray, cardStack);

  return (
    <div className="modal-container-joyride">
      <div className="modal-container-joyride-header">
        <div className="modal-container-joyride-header-icon">
          <img
            src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/checklist-completion.svg"
            alt="publish campaign logo"
            width={151}
            height={135}
          />{' '}
        </div>
        <div className="primary-font-semibold modal-container-joyride-header-content">
          <span className="primary-font-semibold modal-container-joyride-header-content-title">
            Step {currentStage} Completed!
          </span>
        </div>
      </div>
      {completionModalNextItemMap[completedModal] && (
        <span className="primary-font-semibold modal-container-joyride-description">
          Continue to start with {completionModalNextItemMap[completedModal]}
        </span>
      )}
      <div className="modal-container-joyride-card-stack-container">
        {cardStack.map((item, idx, arr) => {
          const isTop = idx === indicesArray[0];
          const nextTop = idx === indicesArray[1];

          return (
            <div
              key={idx}
              className={`card-stack-item ${
                isTop ? 'top' : nextTop ? 'nextTop' : `card-stack-item-${idx}`
              }`}
              style={{
                ...(getCardStyle(idx, isAnimating) as CSSProperties),
                ...(arr.length <= 1 && { animation: 'none' }),
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (!isTop) {
                  let el = document.querySelector(
                    `.card-stack-item-${idx}`
                  ) as HTMLElement;
                  if (!el) console.log('el not found');
                  setTimeout(() => {
                    if (completedModal < 4) {
                      el.style.left = `-${10 * idx}%`;
                      el.style.transition = 'all 1.2s ease';
                    }
                  }, 300);
                }
              }}
            >
              <div
                className={
                  idx === 0 || idx === 1
                    ? 'border-container-selected'
                    : 'border-container'
                }
              >
                <div className="home-screen-new-container-body-steps-item">
                  <div className="home-screen-new-container-body-steps-item-body">
                    <span className="primary-font-semibold home-screen-new-container-body-steps-item-body-label">
                      Step {item.order}
                    </span>
                    <div className="home-screen-new-container-body-steps-item-body-container">
                      <img
                        src={SHARED_PNGS[item.imageKey]}
                        alt=""
                        className="home-screen-new-container-body-steps-item-body-container-image"
                      />
                      <div className="home-screen-new-container-body-steps-item-body-container-text">
                        <span className="primary-font-semibold home-screen-new-container-body-steps-item-body-container-text-heading primary-font-semibold">
                          {item?.name}
                        </span>
                        <span className="primary-font-regular home-screen-new-container-body-steps-item-body-container-text-subheading">
                          {item?.description}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ZoButton
                    label={item?.buttonName}
                    disabled={idx !== 1 || cardStack?.length === 1}
                    onClick={async (e) => {
                      e.stopPropagation();
                      dispatch(updateIsTourActive(false));
                      console.log('nextTop : ', nextTop);
                      dispatch(updateActiveTourModuleIndex(completedModal));
                      dispatch(
                        updateActiveChecklistItemIndex(
                          tourChecklistToModuleMap[completedModal][0]
                        )
                      );
                      dispatch(updateActiveTourTooltipIndex(0));
                      dispatch(updateShowChecklistCompletionModal(null));
                      if (_.startCase(item.name) in redirectChecklistRoutes) {
                        navigate(
                          redirectChecklistRoutes[_.startCase(item.name)].route,
                          {
                            state: {
                              action:
                                redirectChecklistRoutes[_.startCase(item.name)]
                                  .action,
                            },
                          }
                        );
                      }
                      dispatch(updateIsTourActive(true));
                    }}
                    startIcon={
                      idx === 0 && (
                        <SHARED_SVGS.ChecklistCompletedComp
                          width={20}
                          height={20}
                        />
                      )
                    }
                    className={`home-screen-new-container-body-steps-item-button primary-font-semibold ${toKebabCase(
                      item?.name
                    )} ${idx === 0 ? 'button-selected' : ''} ${
                      idx === 0 ? 'button-completed' : ''
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {restartJourney && (
        <span
          className="modal-container-joyride-header-content-restart primary-font-semibold"
          onClick={() => {
            navigate(
              redirectChecklistRoutes[
                checklistItemToTitleMap[completedModal || 1]
              ].route,
              {
                state: {
                  action:
                    redirectChecklistRoutes[
                      checklistItemToTitleMap[completedModal || 1]
                    ].action,
                },
              }
            );
            dispatch(updateActiveTourTooltipIndex(0));
            dispatch(
              updateActiveChecklistItemIndex(
                checklistItemIndexMap[completedModal || 1][0]
              )
            );
            dispatch(updateShowChecklistCompletionModal(null));
          }}
        >
          Explore {restartJourney} Journey Again
        </span>
      )}
      {completedModal === 3 && (
        <span
          className="primary-font-semibold modal-container-joyride-header-content-restart"
          onClick={() => {
            navigate(ALL_ROUTES.HOME_PAGE.path);
            dispatch(updateShowChecklistCompletionModal(null));
            dispatch(updateIsTourActive(false));
          }}
        >
          Go To Dashboard
        </span>
      )}
    </div>
  );
};
