import { SHARED_SVGS, SHARED_PNGS } from '@zonofi/shared';
import React, { useCallback, useEffect, useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import {
  useAppSelector,
  dispatch,
  updateActiveChecklistTaskItem,
  updateShowChecklistSidebar,
  updateExpandPanelFromHomeScreen,
  getChecklistSidebarCompletionStatus,
  getUserId,
  Expanded,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { mainChecklistItems, redirectChecklistRoutes } from '../constants';

export const TourCompletionModal: React.FC<{
  openModalWithChecklistCompletionStatus: any;
}> = ({ openModalWithChecklistCompletionStatus }) => {
  const { completedChecklist } = openModalWithChecklistCompletionStatus;

  const [completionStatus, setCompletionStatus] = useState<any>({});
  const [activeChecklistItem, setActiveChecklistItem] = useState<number | null>(
    0
  );

  const [cardStack, setCardStack] = useState(mainChecklistItems);
  const [topCardIndex, setTopCardIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const navigate = useNavigate();
  const userId = useAppSelector(getUserId);
  const updatedChecklistItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  )[userId];

  const toKebabCase = (str: string) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  const rotateCards = useCallback(() => {
    if (isAnimating) return;

    setIsAnimating(true);

    // Animate all cards simultaneously
    setTopCardIndex((prev) => (prev + 1) % cardStack.length);

    // Reset animation lock after transition completes
    setTimeout(() => {
      setIsAnimating(false);
      // Optional: Move first card to end after animation
      setCardStack((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setTopCardIndex(0); // Reset index since we rotated the array
    }, 600); // Match this with your CSS transition duration
  }, [cardStack.length, isAnimating]);

  useEffect(() => {
    setActiveChecklistItem(topCardIndex);
  }, [topCardIndex]);

  let currentStage;
  let restartJourney;

  switch (completedChecklist) {
    case 'Build Customer List':
      currentStage = 1;
      restartJourney = 'Customer';
      break;
    case 'Create Your Digital Catalog':
      currentStage = 2;
      restartJourney = 'Product';
      break;
    case 'Set Up WABA':
      currentStage = 3;
      restartJourney = null;
      break;
    case 'Launch Your Campaign':
      currentStage = 4;
      restartJourney = 'Campaign';
      break;
    default:
      currentStage = null;
      restartJourney = null;
      break;
  }

  useEffect(() => {
    if (!updatedChecklistItems || updatedChecklistItems.length === 0) return;

    setCompletionStatus((prev) => {
      let newStatus = { ...prev };

      // Check Build Customer List (first 3 items)
      const buildCustomerCompleted = updatedChecklistItems
        .slice(0, 3)
        .every((item) => item?.isCompleted === true);
      newStatus['Build Customer List'] = buildCustomerCompleted;

      // Check Manage Catalog (next 3 items)
      const manageCatalogCompleted = updatedChecklistItems
        .slice(3, 6)
        .every((item) => item?.isCompleted === true);
      newStatus['Create Your Digital Catalog'] = manageCatalogCompleted;

      // Check Set Up WABA (next 2 items)
      const setupWABACompleted = updatedChecklistItems
        .slice(6, 8)
        .every((item) => item?.isCompleted === true);
      newStatus['Set Up WABA'] = setupWABACompleted;

      // Check Publish Campaign (next 3 items)
      const publishCampaignCompleted = updatedChecklistItems
        .slice(8, 11)
        .every((item) => item?.isCompleted === true);
      newStatus['Launch Your Campaign'] = publishCampaignCompleted;

      return newStatus;
    });
  }, [updatedChecklistItems]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setTopCardIndex((prev) => (prev + 1) % mainChecklistItems.length);
    }, 5000); // 5 sec delay before first animation

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (activeChecklistItem === null) {
      setActiveChecklistItem(0);
    } else {
      setActiveChecklistItem(topCardIndex);
    }
  }, []);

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
