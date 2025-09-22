import React from 'react';
import { SimulatorLayout } from '../simulator-layout/simulator-layout';
import './campaign-simulator.scss';
import { SimulatorMobileLayout } from '@zonofi/seller-jtbd-stack/simulator-mobile-layout/simulator-mobile-layout';
import { MobileWhatsappSimulator } from '@zonofi/seller-jtbd-stack/campaign-jtbd-whatsapp/mobile-whatsapp-simulator/mobile-whatsapp-simulator';

import { useCampaignJTBDWhatsappSimulator } from './hooks/use-campaign-jtbd-whatsapp-simulator-screen';
import { SimulatorScreenEnum } from './hooks/interface';
import { SVGS } from '../../assets';

export const CampaignJTBDWhatsappSimulatorScreen: React.FC = () => {
  // const navigate = useNavigate();
  const {
    changeToZonoMoneySimulator,
    contentIndex,
    setContentIndex,
    simulatorScreen,
  } = useCampaignJTBDWhatsappSimulator();

  const leftBodyContent = [
    {
      bodyTitle:
        'Use this channel to talk to your customers and send targeted campaigns',
      bodyItems: [
        {
          title: 'Loyal Customers',
          description: 'Upsell SKU/ grow basket size',
          image: (
            <img src={SVGS.LoyalCustomersIcon} alt="" width={55} height={55} />
          ),
        },
        {
          title: 'Infrequent Customers',
          description: 'Nudge & remind them with time-bound offers',
          image: (
            <img
              src={SVGS.InfrequentCustomersIcon}
              alt=""
              width={55}
              height={55}
            />
          ),
        },
        {
          title: 'Dormant Customers',
          description: 'Target and engage offers on past purchases',
          image: (
            <img
              src={SVGS.DormantCustomersIcon}
              alt=""
              width={55}
              height={55}
            />
          ),
        },
        {
          title: 'Potential Customers',
          description:
            'Drive catalog conversation, use Bot to answer questions',
          image: (
            <img
              src={SVGS.PotentialCustomersIcon}
              alt=""
              width={55}
              height={55}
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
            <img src={SVGS.NudgeCustomersIcon} alt="" width={85} height={85} />
          ),
        },
        {
          title: 'Meaningful Conversations',
          description: 'Start Meaningful conversations....',
          image: (
            <img
              src={SVGS.MeaningfulConversationsIcon}
              alt=""
              width={85}
              height={85}
            />
          ),
        },
        {
          title: 'Targeted Campaigns',
          description: 'Targeted campaigns to get enquiries/ orders',
          image: (
            <img src={SVGS.TargetCampaignsIcon} alt="" width={85} height={85} />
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
              src={SVGS.PersonalizeCatalogueIcon}
              alt=""
              width={136}
              height={136}
            />
          ),
        },
        {
          title: 'Explore Catalogue',
          description: 'Offer option to explore entire 2000+ item catalog',
          image: (
            <img
              src={SVGS.ExploreCatalogueIcon}
              alt=""
              width={136}
              height={136}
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
            <img src={SVGS.SpecificOffersIcon} alt="" width={80} height={80} />
          ),
        },
        {
          title: 'Personalized Catalog Experience',
          description:
            'Dynamically customize the full product catalog for individual users',
          image: (
            <img
              src={SVGS.CatalogExperienceIcon}
              alt=""
              width={80}
              height={80}
            />
          ),
        },
        {
          title: 'Order via Any Format',
          description:
            'Place orders through text messages, handwritten notes, or cart-based workflows.',
          image: (
            <img src={SVGS.OrderFormatIcon} alt="" width={80} height={80} />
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
          image: <img src={SVGS.WhatsAppIcon} alt="" width={55} height={55} />,
        },
      ],
    },
  ];

  const renderSimulator = () => {
    switch (simulatorScreen) {
      case SimulatorScreenEnum.WHATSAPP:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
            noFrame={true}
            setContentIndex={setContentIndex}
            // showBottomStrip={true}
            // showTopStrip={true}
          />
        );

      default:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
            noFrame={true}
            setContentIndex={setContentIndex}
            // showBottomStrip={true}
            // showTopStrip={true}
          />
        );
    }
  };
  return (
    <SimulatorLayout
      leftHeading={'Publish on WhatsApp'}
      leftHeadingIcon={
        <img
          src={SVGS.LeftArrowBlack}
          alt=""
          onClick={() => {
            // navigate(ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path);
          }}
        />
      }
      leftBodyHeading={leftBodyContent[contentIndex].bodyTitle}
      leftBodyItems={leftBodyContent[contentIndex].bodyItems}
      noPadding={true}
      rightHeading={'Your Buyers Journey on WhatsApp'}
      rightBody={
        <SimulatorMobileLayout fullScreen={true} noFrame={true}>
          {renderSimulator()}
        </SimulatorMobileLayout>
      }
      showLeftSection={false}
      showRightSectionHeader={false}
    />
  );
};
