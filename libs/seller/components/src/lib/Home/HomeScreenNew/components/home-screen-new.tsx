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

  const [cachedChecklistItems, setCachedChecklistItems] = useState([]);

  const localData = localStorage.getItem('cachedChecklistItems');
  useEffect(() => {
    if (localData) {
      setCachedChecklistItems(JSON.parse(localData));
    }
  }, [localData]);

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
          <div className="home-screen-new-container-body-completion">
            <div className="home-screen-new-container-body-completion-bar"></div>
            <div className="home-screen-new-container-body-completion-percent">
              <span className="home-screen-new-container-body-completion-percent-icon"></span>
              <span className="home-screen-new-container-body-completion-percent-text">
                {'0% complete'}
              </span>
            </div>
          </div>

          <div className="home-screen-new-container-body-steps">
            {cachedChecklistItems?.map((item, idx) => (
              <div
                className={`home-screen-new-container-body-steps-item ${
                  isStep1Selected ? 'item-selected' : ''
                } ${isStep1Completed ? 'item-completed' : ''}`}
                key={item?.id}
              >
                <span className="home-screen-new-container-body-steps-item-label">
                  Step {idx + 1}
                </span>

                <div className="home-screen-new-container-body-steps-item-container">
                  <img
                    src={SHARED_PNGS[item?.imageKey]}
                    alt=""
                    className="home-screen-new-container-body-steps-item-container-image"
                  />
                  <div className="home-screen-new-container-body-steps-item-container-text">
                    <span className="home-screen-new-container-body-steps-item-container-text-heading primary-font-semibold">
                      {item?.name}
                    </span>
                    <span className="home-screen-new-container-body-steps-item-container-text-subheading">
                      {item?.description}
                    </span>
                  </div>
                </div>

                <ZoButton
                  label={item?.buttonName}
                  disabled={item?.isCompleted}
                  onClick={() => {
                    onClick(item);
                    console.log(
                      'redirect enum : ',
                      item?.startCaseName,
                      ' redirect enum value : ',
                      RedirectChecklistRoutes[item?.startCaseName]
                    );
                    navigate(
                      RedirectChecklistRoutes[item?.startCaseName]?.route,
                      {
                        state: {
                          action:
                            RedirectChecklistRoutes[item?.startCaseName]
                              ?.action,
                        },
                      }
                    );
                  }}
                  style={{
                    background: item?.isCompleted
                      ? '#2ABB7F'
                      : 'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
                  }}
                  className={`home-screen-new-container-body-steps-item-button ${
                    isStep1Selected ? 'button-selected' : ''
                  } ${item?.isCompleted ? 'button-completed' : ''}`}
                  startIcon={
                    <img src={SHARED_PNGS.CheckoutPng} width={20} height={20} />
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
