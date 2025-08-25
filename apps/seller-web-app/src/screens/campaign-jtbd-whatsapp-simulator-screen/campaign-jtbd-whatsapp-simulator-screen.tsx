import React from 'react';
import { SimulatorLayout } from '../simulator-layout/simulator-layout';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import './campaign-jtbd-whatsapp-simulator-screen.scss';
import { useNavigate } from 'react-router-dom';
import {
  MobileWhatsappSimulator,
  SimulatorMobileLayout,
  ZonoMoneySimulator,
} from '@zonofi/seller-tour-stack';
import { useCampaignJTBDWhatsappSimulator } from './hooks/use-campaign-jtbd-whatsapp-simulator-screen';
import { SimulatorScreenEnum } from './hooks/interface';
import {
  ZoSyncInfoModal,
  ZoSyncPaymentNudgeModal,
} from '@zonofi/seller-components';
import {
  getInfoModal,
  useAppSelector,
  InfoModalEnum,
} from '@zonofi/seller-rtk-store';

export const CampaignJTBDWhatsappSimulatorScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    changeToZonoMoneySimulator,
    contentIndex,
    setContentIndex,
    simulatorScreen,
    zonoMoneyUrl,
  } = useCampaignJTBDWhatsappSimulator();

  const infoModal = useAppSelector(getInfoModal);

  const leftBodyContent = [
    {
      bodyTitle:
        'Use this channel to talk to your customers and send targeted campaigns',
      bodyItems: [
        {
          title: 'Loyal Customers',
          description: 'Upsell SKU/ grow basket size',
          image: (
            <img
              src={SHARED_SVGS.LoyalCustomersIcon}
              alt=""
              width={55}
              height={55}
            />
          ),
        },
        {
          title: 'Infrequent Customers',
          description: 'Nudge & remind them with time-bound offers',
          image: (
            <img
              src={SHARED_SVGS.InfrequentCustomersIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Dormant Customers',
          description: 'Target and engage offers on past purchases',
          image: (
            <img
              src={SHARED_SVGS.DormantCustomersIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Potential Customers',
          description:
            'Drive catalog conversation, use Bot to answer questions',
          image: (
            <img
              src={SHARED_SVGS.PotentialCustomersIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
      ],
    },
    {
      bodyTitle: 'Try your AI Agent in action',
      bodyItems: [
        {
          title: 'Nudge Customers',
          description: 'to ask questions on product/catalog/offers etc',
          image: (
            <img
              src={SHARED_SVGS.NudgeCustomersIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Meaningful Conversations',
          description: 'Start Meaningful conversations....',
          image: (
            <img
              src={SHARED_SVGS.MeaningfulConversationsIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Targeted Campaigns',
          description: 'Targeted campaigns to get enquiries/ orders',
          image: (
            <img
              src={SHARED_SVGS.TargetCampaignsIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
      ],
    },
    {
      bodyTitle: 'View Catalogue',
      bodyItems: [
        {
          title: 'Personalize Catalogue ',
          description:
            'to customer-specific products basis past purchase/ conversations',
          image: (
            <img
              src={SHARED_SVGS.PersonalizeCatalogueIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Explore Catalogue',
          description: 'Offer option to explore entire 2000+ item catalog',
          image: (
            <img
              src={SHARED_SVGS.ExploreCatalogueIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
      ],
    },
    {
      bodyTitle: 'Add to cart',
      bodyItems: [
        {
          title: 'Customer-Specific Offers',
          description:
            'Automate limited-time schemes and pricing tailored to each customer',
          image: (
            <img
              src={SHARED_SVGS.SpecificOffersIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Personalized Catalog Experience',
          description:
            'Dynamically customize the full product catalog for individual users',
          image: (
            <img
              src={SHARED_SVGS.CatalogExperienceIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Order via Any Format',
          description:
            'Place orders through text messages, handwritten notes, or cart-based workflows.',
          image: (
            <img
              src={SHARED_SVGS.OrderFormatIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
      ],
    },
    {
      bodyTitle: 'Order Received',
      bodyItems: [
        {
          title: 'Instant WhatsApp Response',
          description:
            'Automatically respond to every order or enquiry with relevant pricing, discounts, and order details via WhatsApp.',
          image: (
            <img
              src={SHARED_SVGS.WhatsappOutlinedIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
        {
          title: 'Auto-Notify Your Team',
          description:
            'Orders are instantly routed to the assigned distributor, salesperson, or operations team for swift confirmation and fulfillment.',
          image: (
            <img
              src={SHARED_SVGS.NotifyCustomersIcon}
              alt=""
              width={32}
              height={32}
            />
          ),
        },
      ],
    },
    {
      bodyTitle: 'Simple pricing. Single product. Unlimited users',
      bodyItems: [],
    },
  ];

  const renderSimulator = () => {
    switch (simulatorScreen) {
      case SimulatorScreenEnum.WHATSAPP:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
            setContentIndex={setContentIndex}
          />
        );
      case SimulatorScreenEnum.ZONOMONEY:
        return <ZonoMoneySimulator zonoMoneyUrl={zonoMoneyUrl} />;
      default:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
            setContentIndex={setContentIndex}
          />
        );
    }
  };

  const renderInfoModals = () => {
    switch (infoModal) {
      case InfoModalEnum.ZO_SYNC_INFO_MODAL:
        return <ZoSyncInfoModal />;
      case InfoModalEnum.ZO_SYNC_PURCHACE_NUDGE_MODAL:
        return <ZoSyncPaymentNudgeModal setContentIndex={setContentIndex} />;
      default:
        return null;
    }
  };

  return (
    <>
      <SimulatorLayout
        contentIndex={contentIndex}
        leftHeading={'Publish on WhatsApp'}
        leftHeadingIcon={
          <img
            src={SHARED_SVGS.LeftArrowBlack}
            alt=""
            onClick={() => {
              navigate(ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path);
            }}
          />
        }
        leftBodyHeading={leftBodyContent[contentIndex].bodyTitle}
        leftBodyItems={leftBodyContent[contentIndex].bodyItems}
        rightHeading={'Your Buyers Journey on WhatsApp'}
        rightBody={
          <SimulatorMobileLayout>{renderSimulator()}</SimulatorMobileLayout>
        }
      />
      {renderInfoModals()}
    </>
  );
};
