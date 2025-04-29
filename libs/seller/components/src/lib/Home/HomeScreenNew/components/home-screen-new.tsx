import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import './home-screen-new.scss';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
} from '@zonofi/shared';
import { Socket } from 'socket.io-client';
import startCase from 'lodash/startCase';
import { useNavigate } from 'react-router-dom';

export interface HomeScreenNewProps {
  onClick: (item: any) => void;
  emitChecklistEvents: ({
    socket,
    sessionId,
    checklistItem,
    userID,
    path,
  }: {
    socket: Socket;
    sessionId: string;
    checklistItem: any;
    userID: string;
    path: string;
  }) => void;
  checklistItem: any;
  sessionId: any;
  newSellerName: string;
}

export const RedirectChecklistRoutes = {
  'Build Customer List': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    action: false,
  },
  'Manage Catalogue Listing': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    action: false,
  },
  'Setup WABA': {
    route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    action: false,
  },
  'Publish Campaign': {
    route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
    action: true,
  },
};

interface StepState {
  id: string;
  isCompleted: boolean;
}

export const HomeScreenNew: React.FC<HomeScreenNewProps> = ({
  onClick,
  checklistItem,
  sessionId,
  emitChecklistEvents,
  newSellerName,
}) => {
  const [isStep1Completed, setIsStep1Completed] = useState<boolean>(true);
  const [isStep2Completed, setIsStep2Completed] = useState<boolean>(false);
  const [isStep3Completed, setIsStep3Completed] = useState<boolean>(false);
  const [isStep4Completed, setIsStep4Completed] = useState<boolean>(false);
  const [isStep1Selected, setIsStep1Selected] = useState<boolean>(false);
  const [isStep2Selected, setIsStep2Selected] = useState<boolean>(true);
  const [isStep3Selected, setIsStep3Selected] = useState<boolean>(false);
  const [isStep4Selected, setIsStep4Selected] = useState<boolean>(false);

  const navigate = useNavigate();

  const [cachedChecklistItems, setCachedChecklistItems] = useState<any[]>([]);
  const [stepStates, setStepStates] = useState<StepState[]>([]);

  const localData = localStorage.getItem('cachedChecklistItems');
  const savedStates = localStorage.getItem('stepStates');

  useEffect(() => {
    if (localData) {
      setCachedChecklistItems(JSON.parse(localData));
    }
  }, [localData]);

  useEffect(() => {
    if (savedStates) {
      setStepStates(JSON.parse(savedStates));
    }
  }, [savedStates]);

  const markStepCompleted = (id: string) => {
    setStepStates((prev) => {
      const updated = prev.map((s) =>
        s.id === id ? { ...s, isCompleted: true } : s
      );
      return updated;
    });
  };

  const getIsCompleted = (id: string) => {
    const step = stepStates.find((s) => s.id === id);
    return step?.isCompleted || false;
  };

  const getIsActive = (index: number) => {
    if (index === 0) return true; // First step is always initially active
    // All previous steps must be completed
    for (let i = 0; i < index; i++) {
      const step = cachedChecklistItems[i];
      if (!getIsCompleted(step.id)) return false;
    }
    return true;
  };

  const handleStepClick = (item: any) => {
    onClick(item);
    navigate(RedirectChecklistRoutes[item?.startCaseName]?.route, {
      state: {
        action: RedirectChecklistRoutes[item?.startCaseName]?.action,
      },
    });
  };

  return (
    <div className="home-screen-new primary-font-regular">
      <div className="home-screen-new-header">
        <span className="home-screen-new-header-heading primary-font-semibold">
          {`Hello, ${newSellerName}.`}
        </span>
        <span className="home-screen-new-header-subheading">
          Welcome to Zotok
        </span>
      </div>

      <div className="home-screen-new-container">
        <div className="home-screen-new-container-bar"></div>
        <div className="home-screen-new-container-body">
          <div className="home-screen-new-container-body-header">
            <span className="home-screen-new-container-body-header-text">
              Explore ZöTok
            </span>
            <span className="home-screen-new-container-body-header-heading">
              Grow revenue by WhatsApp campaigns! 🚀
            </span>
            <span className="home-screen-new-container-body-header-subheading">
              Follow the steps in sequence, clicking Create to complete each
              action, and track your progress with the indicator.
            </span>
          </div>

          <div className="home-screen-new-container-body-steps">
            {cachedChecklistItems?.map((item, idx) => {
              const isCompleted = getIsCompleted(item.id);
              const isActive = getIsActive(idx);

              return (
                <div
                  key={item.id}
                  className={`${
                    isActive ? 'border-container-selected' : 'border-container'
                  }`}
                >
                  <div className={`home-screen-new-container-body-steps-item`}>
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
                      label={item?.buttonName}
                      disabled={!isActive || isCompleted}
                      onClick={() => {
                        handleStepClick(item);
                        markStepCompleted(item.id);
                      }}
                      className={`home-screen-new-container-body-steps-item-button ${
                        isActive ? 'button-selected' : ''
                      } ${isCompleted ? 'button-completed' : ''}`}
                      startIcon={
                        isCompleted && (
                          <img
                            src={SHARED_PNGS.CheckoutPng}
                            width={20}
                            height={20}
                            alt="completed-icon"
                          />
                        )
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
