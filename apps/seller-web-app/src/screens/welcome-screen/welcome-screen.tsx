import React from 'react';
import { CFA_COMMERCE_APP_ROUTES, SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import './welcome-screen.scss';
import {
  dispatch,
  getCurrentStepId,
  getJTBDDataFromFirebase,
  updateCurrentTooltipIndex,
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
  status: 'in-progress' | 'not-started' | 'completed';
  btnText: string;
  pending?: boolean;
  onBtnClick: () => void;
}

export const WelcomeScreen = () => {
  const navigate = useNavigate();
  const currentStepId = useAppSelector(getCurrentStepId);
  const jtbdData = useAppSelector(getJTBDDataFromFirebase);

  const WELCOME_HIGHLIGHTS: WelcomeHighlight[] = [
    {
      heading: 'Launch Smart Campaigns with AI Conversations',
      description:
        'Send bulk messages, do follow-ups and reply queries with Order Now button on WhatsApp.',
      imageClass: 'card3-image',
      imageUrl: SHARED_PNGS.SmartCampaignsImage,
      btnText: 'View',
      status: 'in-progress',
      onBtnClick: () => {
        dispatch(updateCurrentTourId('user_tour'));
        dispatch(updateIsTourActive(true));
        navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
      },
    },
    {
      heading: 'Capture Orders Directly from Your Whatsapp Store',
      description:
        'Show complete catalogs with photos and capture handwritten/text/voice/cart orders synced with Tally/ERP.',
      imageClass: 'card1-image',
      imageUrl: SHARED_PNGS.CaptureOrdersImage,
      btnText: 'View',
      status: 'completed',
      onBtnClick: () => {
        const allItems = jtbdData?.[0]?.groups.flatMap((group) => group.items);
        const item = allItems.find((item) => item.stepId === currentStepId);
        dispatch(updateCurrentTourId('order_management'));
        dispatch(updateCurrentTooltipIndex(0));
        dispatch(updateIsJTBDTourActive(true));
        navigate(item?.navigateUrl);
      },
    },
    {
      heading: 'Automate Business Communication',
      description:
        'One click connect with Tally/ERP for AI to send invoices, dispatch notes, payment reminders and answer queries.',
      imageClass: 'card4-image',
      imageUrl: SHARED_PNGS.AutomateBusinessImage,
      btnText: 'View',
      status: 'not-started',
      pending: true,
      onBtnClick: () => {},
    },
    {
      heading: 'Integrate Field & Operations Teams ',
      description:
        'View and Manage all business chats on WhatsApp - distributors, sales teams, operations - in one virtual Dashboard.',
      imageClass: 'card2-image',
      imageUrl: SHARED_PNGS.IntegrateFieldImage,
      btnText: 'View',
      status: 'not-started',
      pending: true,
      onBtnClick: () => {},
    },
    {
      heading: 'Let AI Handle Customer Queries',
      description:
        'Answer product queries (specs/ availability/ price/ schemes) and get orders.',
      imageClass: 'card5-image',
      imageUrl: SHARED_PNGS.LetAIHandleImage,
      btnText: 'View',
      status: 'not-started',
      pending: true,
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
      <div className="welcome-screen-container-content">
        <div
          className="welcome-screen-container-header"
          style={{
            background: `url(${SHARED_PNGS.WelcomeScreenMask})`,
          }}
        >
          <div className="welcome-screen-container-header-left">
            <div className="welcome-screen-container-header-left-text">
              <span className="modal-guidance primary-font-bold">
                User Guidance
              </span>
              <span className="modal-heading primary-font-bold">
                Increase Sales Reach by 5-15% using GenAI on WhatsApp
              </span>
              <span className="modal-description primary-font-semibold">
                Get Started with any one of the following to enable GenAI for
                your business.
              </span>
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
          {WELCOME_HIGHLIGHTS.map((item) => {
            let btnText = item?.btnText;
            switch (item?.status) {
              case 'completed':
                btnText = 'View';
                break;
              case 'not-started':
                btnText = 'Start Tour';
                break;
              case 'in-progress':
                btnText = 'Resume';
                break;
              default:
                break;
            }
            return (
              <div
                className="welcome-highlight-card"
                style={{
                  ...(item?.pending ? { filter: 'grayScale(1)' } : {}),
                }}
              >
                <div className={`card-image ${item.imageClass}`}>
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
                    label={btnText}
                    onClick={item.onBtnClick}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
