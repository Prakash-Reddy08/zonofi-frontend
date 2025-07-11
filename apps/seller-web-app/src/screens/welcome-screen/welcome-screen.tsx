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
  imageClass: string;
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
      imageClass: 'card1-image',
      imageUrl: SHARED_PNGS.CaptureOrdersImage,
      btnText: 'View',
      onBtnClick: () => {
        dispatch(updateCurrentTourId('order_management'));
        dispatch(updateIsJTBDTourActive(true));
        navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
      },
    },
    {
      heading: 'Integrate Field & Operations Teams ',
      description:
        'View and Manage all business chats on WhatsApp - distributors, sales teams, operations - in one virtual Dashboard.',
      imageClass: 'card2-image',
      imageUrl: SHARED_PNGS.IntegrateFieldImage,
      btnText: 'View',
      onBtnClick: () => {
        dispatch(updateCurrentTourId('user_tour'));
        dispatch(updateIsTourActive(true));
        navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
      },
    },
    {
      heading: 'Launch Smart Campaigns with AI Conversations',
      description:
        'Send bulk messages, do follow-ups and reply queries with Order Now button on WhatsApp.',
      imageClass: 'card3-image',
      imageUrl: SHARED_PNGS.SmartCampaignsImage,
      btnText: 'View',
      onBtnClick: () => {},
    },
    {
      heading: 'Automate Business Communication',
      description:
        'One click connect with Tally/ERP for AI to send invoices, dispatch notes, payment reminders and answer queries.',
      imageClass: 'card4-image',
      imageUrl: SHARED_PNGS.AutomateBusinessImage,
      btnText: 'View',
      onBtnClick: () => {},
    },
    {
      heading: 'Let AI Handle Customer Queries',
      description:
        'Answer product queries (specs / availability / price / schemes) and get orders.',
      imageClass: 'card5-image',
      imageUrl: SHARED_PNGS.LetAIHandleImage,
      btnText: 'View',
      onBtnClick: () => {},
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
          <div className="welcome-screen-container-header-left">
            <div className="welcome-screen-container-header-left-text">
              <span className="modal-heading primary-font-bold">
                Increase Sales Reach by 5-15% using GenAI on WhatsApp
              </span>
              <span className="modal-description primary-font-semibold">
                Show complete catalogs with photos and capture
                handwritten/text/voice/cart orders synced with Tally/ERP.
              </span>
            </div>
            <div className="welcome-screen-container-header-left-button">
              <ZoButton
                className="header-button"
                label={'View'}
                onClick={() => {
                  dispatch(updateCurrentTourId('order_management'));
                  dispatch(updateIsJTBDTourActive(true));
                  navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
                }}
              />
            </div>
          </div>
          <div className="welcome-screen-container-header-right">
            <img
              src={SHARED_PNGS.WelcomeScreenImage}
              alt=""
              className="header-image"
            />
          </div>
        </div>
        <div className="welcome-screen-container-body">
          {WELCOME_HIGHLIGHTS.map((item) => (
            <div className="welcome-highlight-card">
              <div className={`card-image ${item.imageClass}`}>
                {' '}
                <img src={item.imageUrl} alt="" />
              </div>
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
