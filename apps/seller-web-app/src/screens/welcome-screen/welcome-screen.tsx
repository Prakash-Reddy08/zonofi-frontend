import React from 'react';
import { CFA_COMMERCE_APP_ROUTES, SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './welcome-screen.scss';
import {
  dispatch,
  getWorkspace,
  updateCurrentTourId,
  updateIsJTBDTourActive,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

interface WelcomeHighlight {
  heading: string;
  description: string;
  imageUrl: string;
  btnText: string;
  onBtnClick: () => void;
}

export const WelcomeScreen = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);

  const WELCOME_HIGHLIGHTS: WelcomeHighlight[] = [
    {
      heading: 'Capture Orders Directly from Your Whatsapp Store',
      description:
        'Show complete catalogs with photos and capture handwritten/text/voice/cart orders synced with Tally/ERP.',
      imageUrl: SHARED_PNGS.WelcomeCard1,
      btnText: 'View',
      onBtnClick: () => {
        dispatch(updateCurrentTourId('order_management'));
        dispatch(updateIsJTBDTourActive(true));
        navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
      },
    },
    {
      heading: 'Grow revenue by WhatsApp Campaigns! 🚀',
      description:
        'Quickly add new customer details to manage and streamline your client interactions.',
      imageUrl: SHARED_PNGS.WelcomeCard1,
      btnText: 'View',
      onBtnClick: () => {
        dispatch(updateCurrentTourId('user_tour'));
        dispatch(updateIsTourActive(true));
        navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
      },
    },
  ];

  return (
    <div
      className="welcome-screen-container primary-font-regular"
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <img
        src={SHARED_PNGS.WelcomeLayer1}
        alt=""
        className="welcome-screen-container-background layer-1"
      />
      <img
        src={SHARED_PNGS.WelcomeLayer2}
        alt=""
        className="welcome-screen-container-background layer-2"
      />
      <div className="welcome-screen-container-content">
        <div className="welcome-screen-container-header">
          <div className="welcome-screen-container-header-part-1">
            <img src={SHARED_PNGS.WelcomeCup} alt="" className="header-image" />
            <span className="modal-heading primary-font-bold">
              {`Welcome! ${workspace?.spaceName ?? ''}`}
            </span>
            <span className="modal-description primary-font-semibold">
              You have taken the first step towards digital transformation. Pick
              any one of the following to get started!
            </span>
          </div>
          <div className="welcome-screen-container-header-part-2">
            <span className="part-2-text primary-font-bold">
              Increase Sales Reach by 5-15% using GenAI on WhatsApp
            </span>
          </div>
        </div>
        <div className="welcome-screen-container-body">
          {WELCOME_HIGHLIGHTS.map((item) => (
            <div className="welcome-highlight-card">
              <img src={item.imageUrl} alt="" className="card-image" />
              <div className="card-body">
                <div className="card-body-text">
                  <span className="body-heading primary-font-semibold">
                    {item.heading}
                  </span>
                  <span className="body-description">{item.description}</span>
                </div>
                <ZoButton
                  className="card-body-button"
                  label={item.btnText}
                  onClick={item.onBtnClick}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
