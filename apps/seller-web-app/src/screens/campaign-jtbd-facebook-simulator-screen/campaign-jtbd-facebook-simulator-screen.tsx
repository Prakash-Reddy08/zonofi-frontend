import React from 'react';
import { SimulatorLayout } from '../simulator-layout/simulator-layout';
import { SHARED_SVGS } from '@zonofi/shared';
import './campaign-jtbd-facebook-simulator-screen.scss';
import { useNavigate } from 'react-router-dom';
import { FaceBookCampaignMobilePreview } from '@zonofi/seller-tour-stack';
import {
  dispatch,
  updateActiveTourTooltipIndex,
} from '@zonofi/seller-rtk-store';

export const CampaignJTBDFacebookSimulatorScreen: React.FC = () => {
  const navigate = useNavigate();
  const bodyItems = [
    {
      title: 'Boost Ad Engagement with GenAI on WhatsApp',
      description:
        'Facebook/ Insta/ Google Ads - can get significantly engaging with a GenAI on WhatsApp journey. Most B2B customers have multiple follow up questions on product, margin, schemes, availability etc. ',
      image: (
        <img src={SHARED_SVGS.WhatsAppIcon} alt="" width={55} height={55} />
      ),
    },
    {
      title: 'Turn Digital Leads into Ongoing WhatsApp Conversations',
      description:
        "It is important to drive the digital lead to WhatsApp to create a channel for 'two-way communication', answer all their queries in the session and allow the ability to retarget them through mid-funnel follow up WhatsApp campaigns relevant to their queries.",
      image: <img src={SHARED_SVGS.AiIcon} alt="" width={55} height={55} />,
    },
    {
      title: 'CTWA > Leaky Funnels',
      description:
        "Compared to a 'leaky funnel' for Facebook/ Google ad directing to Website/ App Store - a CTWA campaign has consistently delivered higher RoI by driving Campaign --> Conversation --> Engagement --> Enquiry --> Orders",
      image: <img src={SHARED_SVGS.FunnelIcon} alt="" width={55} height={55} />,
    },
  ];
  return (
    <SimulatorLayout
      leftHeading={'Post Ad for CTWA'}
      leftHeadingIcon={
        <img
          src={SHARED_SVGS.LeftArrowBlack}
          alt=""
          onClick={() => {
            dispatch(updateActiveTourTooltipIndex(12));
            navigate(-1);
          }}
        />
      }
      leftBodyHeading={'View Campaign'}
      leftBodyItems={bodyItems}
      rightHeading={'Buyer Journey on Facebook'}
      rightBody={
        <div
          style={{
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <FaceBookCampaignMobilePreview
            profileName="Agri Tech Pvt"
            description="🔥Hurry Up!!! Get your exclusive quote today"
            imageUrl="/images/sale-preview.jpg"
            domain="AGRITECHPVTLTD.COM"
            headline="Amazing offer's on"
          />
        </div>
      }
    />
  );
};
