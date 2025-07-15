import React, { useEffect } from 'react';
import { CFA_COMMERCE_APP_ROUTES, SHARED_PNGS } from '@zonofi/shared';
import './welcome-screen.scss';
import {
  dispatch,
  getCurrentStepId,
  getJTBDDataFromFirebase,
  getTourDataFromFirbase,
  JTBDTourData,
  updateCurrentStepId,
  updateCurrentTooltipId,
  updateCurrentTooltipIndex,
  updateCurrentTourId,
  updateIsJTBDTourActive,
  updateIsTourActive,
  updateJTBDEvents,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { WelcomeHighlightCard } from '@zonofi/seller-components';

interface WelcomeHighlight {
  heading: string;
  description: string;
  imageClass: string;
  imageUrl: string;
  status: Status;
  btnText: string;
  pending?: boolean;
  onBtnClick: () => void;
}

type Status = 'in-progress' | 'not-started' | 'completed';

export const WelcomeScreen = () => {
  const navigate = useNavigate();
  const currentStepId = useAppSelector(getCurrentStepId);
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);
  const tourData = useAppSelector(getTourDataFromFirbase);

  const WELCOME_HIGHLIGHTS: WelcomeHighlight[] = [
    {
      heading: 'Launch Smart Campaigns with AI Conversations',
      description:
        'Send bulk messages, do follow-ups and reply queries with Order Now button on WhatsApp.',
      imageClass: 'card3-image',
      imageUrl: SHARED_PNGS.SmartCampaignsImage,
      btnText: 'View',
      status: tourData?.every((item) => item?.status === 'completed')
        ? 'completed'
        : tourData?.every((item) => item?.status === 'pending')
        ? 'not-started'
        : 'in-progress',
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
      status: jtbdDataFromFirebase?.[0]?.groups
        .flatMap((group) => group.items)
        ?.every((item) => item?.isCompleted)
        ? 'completed'
        : jtbdDataFromFirebase?.[0]?.groups
            .flatMap((group) => group.items)
            ?.every((item) => !item?.isCompleted)
        ? 'not-started'
        : 'in-progress',
      onBtnClick: () => {
        const allItems = jtbdDataFromFirebase?.[0]?.groups.flatMap(
          (group) => group.items
        );
        const item = allItems.find((item) => item.stepId === currentStepId);
        dispatch(updateCurrentTourId('order_management'));
        dispatch(updateCurrentTooltipIndex(0));
        dispatch(updateIsJTBDTourActive(true));
        if (item?.navigateUrl) {
          navigate(item?.navigateUrl);
        } else {
          dispatch(updateCurrentStepId('view-products'));
          dispatch(updateCurrentTooltipId('view-products'));
          navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
        }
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

  const fetchEventsData = (jtbdData: JTBDTourData) => {
    const events = jtbdData?.groups?.flatMap((group) =>
      group?.items?.map((item) => item?.event)
    );
    dispatch(updateJTBDEvents(events));
  };

  useEffect(() => {
    if (jtbdDataFromFirebase) {
      const data = jtbdDataFromFirebase?.[0];
      const jtbdData = {
        title: data?.title,
        groups: data?.groups?.map((group) => {
          return {
            title: group?.title,
            order: group?.order,
            items: group?.items?.map((item) => {
              return {
                title: item?.title,
                event: item?.event,
                order: item?.order,
                stepId: item?.stepId,
                tooltipConfig: item?.tooltipConfig,
                navigateUrl: item?.navigateUrl,
              };
            }),
          };
        }),
      };

      fetchEventsData(jtbdData);
    }
  }, []);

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
            return <WelcomeHighlightCard item={item} />;
          })}
        </div>
      </div>
    </div>
  );
};
