import React from 'react';
import { SimulatorLayout } from '../simulator-layout/simulator-layout';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import './campaign-jtbd-whatsapp-simulator-screen.scss';
import { useNavigate } from 'react-router-dom';
import {
  MobileWhatsappSimulator,
  SimulatorMobileLayout,
} from '@zonofi/seller-tour-stack';

export const CampaignJTBDWhatsappSimulatorScreen: React.FC = () => {
  const navigate = useNavigate();
  return (
    <SimulatorLayout
      leftHeading={'Publish on WhatsApp'}
      leftHeadingIcon={
        <img
          src={SHARED_SVGS.LeftArrowBlack}
          alt=""
          onClick={() => {
            navigate(-1);
          }}
        />
      }
      leftBodyHeading={'View Campaign'}
      leftBodyDescription={
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,"
      }
      rightHeading={'Buyer Journey on WhatsApp'}
      rightBody={
        <SimulatorMobileLayout>
          <MobileWhatsappSimulator />
        </SimulatorMobileLayout>
      }
    />
  );
};
