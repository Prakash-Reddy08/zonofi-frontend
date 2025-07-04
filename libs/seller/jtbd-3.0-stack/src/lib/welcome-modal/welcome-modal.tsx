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
  getWorkspace,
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

interface WelcomeModalProps {
  onClose: () => void;
}

export const WelcomeModal = ({ onClose }: WelcomeModalProps) => {
  const workspace = useAppSelector(getWorkspace);
  const navigate = useNavigate();

  const WELCOME_HIGHLIGHTS: WelcomeHighlight[] = [
    {
      heading: 'Setup digital order management on WhatsApp 📦📲🛒',
      description:
        'Quickly add new customer details to manage and streamline your client interactions.',
      imageUrl: SHARED_PNGS.WelcomeCard1,
      btnText: 'View',
      onBtnClick: () => {
        dispatch(updateIsTourActive(true));
        navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
      },
    },
    {
      heading: 'Grow revenue by WhatsApp Campaigns! 🚀',
      description:
        'Quickly add new customer details to manage and streamline your client interactions.',
      imageUrl: SHARED_PNGS.WelcomeCard1,
      btnText: 'View',
      onBtnClick: () => {},
    },
    {
      heading: 'Grow revenue by WhatsApp Campaigns! 🚀',
      description:
        'Quickly add new customer details to manage and streamline your client interactions.',
      imageUrl: SHARED_PNGS.WelcomeCard1,
      btnText: 'View',
      onBtnClick: () => {},
    },
  ];

  return (
    <div className="welcome-modal primary-font-regular">
      <div className="welcome-modal-container">
        <img
          src={SHARED_SVGS.CloseCrossIcon}
          alt=""
          className="welcome-modal-container-close"
          onClick={onClose}
        />
        <div className="welcome-modal-container-header">
          <img src={SHARED_PNGS.WelcomeCup} alt="" className="header-image" />
          <span className="modal-heading primary-font-bold">
            {`Welcome! ${workspace?.spaceName}`}
          </span>
          <span className="modal-description">Need something here....</span>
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
  );
};
