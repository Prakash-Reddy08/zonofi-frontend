import React from 'react';
import {
  CFA_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './welcome-modal.scss';
import {
  dispatch,
  updateCurrentTourId,
  updateIsJTBDTourActive,
  updateIsTourActive,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

interface WelcomeHighlight {
  heading: string;
  description: string;
  imageUrl: string;
  btnText: string;
  onBtnClick: () => void;
}

interface WelcomeModalProps {
  onClose: () => void;
  tradeName: string;
}

export const WelcomeModal = ({ onClose, tradeName }: WelcomeModalProps) => {
  const navigate = useNavigate();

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
    // {
    //   heading: 'Integrate Field & Operations Teams',
    //   description:
    //     'View and Manage all business chats on WhatsApp - distributors, sales teams, operations - in one virtual Dashboard.',
    //   imageUrl: SHARED_PNGS.WelcomeCard1,
    //   btnText: 'View',
    //   onBtnClick: () => {
    //     dispatch(updateCurrentTourId('user_tour'));
    //     dispatch(updateIsTourActive(true));
    //     navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
    //   },
    // },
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
    <div className="welcome-modal primary-font-regular" onClick={onClose}>
      <div
        className="welcome-modal-container"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <img
          src={SHARED_SVGS.CloseCrossIcon}
          alt=""
          className="welcome-modal-container-close"
          onClick={onClose}
        />
        <div className="welcome-modal-container-content">
          <div className="welcome-modal-container-header">
            <img src={SHARED_PNGS.WelcomeCup} alt="" className="header-image" />
            <span className="modal-heading primary-font-bold">
              {`Welcome! ${tradeName}`}
            </span>
            <span className="modal-description primary-font-semibold">
              You have taken the first step towards digital transformation. Pick
              any one of the following to get started!
            </span>
          </div>
          <div className="welcome-modal-container-body">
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
    </div>
  );
};
