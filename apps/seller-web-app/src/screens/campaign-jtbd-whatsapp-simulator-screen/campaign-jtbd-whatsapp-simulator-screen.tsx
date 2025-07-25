import React from 'react';
import { SimulatorLayout } from '../simulator-layout/simulator-layout';
import { SHARED_SVGS } from '@zonofi/shared';
import './campaign-jtbd-whatsapp-simulator-screen.scss';
import { useNavigate } from 'react-router-dom';
import {
  MobileWhatsappSimulator,
  SimulatorMobileLayout,
  ZonoMoneySimulator,
} from '@zonofi/seller-tour-stack';
import { useCampaignJTBDWhatsappSimulator } from './hooks/use-campaign-jtbd-whatsapp-simulator-screen';
import { SimulatorScreenEnum } from './hooks/interface';

export const CampaignJTBDWhatsappSimulatorScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    changeToZonoMoneySimulator,
    setSimulatorScreen,
    simulatorScreen,
    zonoMoneyUrl,
  } = useCampaignJTBDWhatsappSimulator();

  const renderSimulator = () => {
    switch (simulatorScreen) {
      case SimulatorScreenEnum.WHATSAPP:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          />
        );
      case SimulatorScreenEnum.ZONOMONEY:
        return <ZonoMoneySimulator zonoMoneyUrl={zonoMoneyUrl} />;
      default:
        return (
          <MobileWhatsappSimulator
            changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          />
        );
    }
  };
  return (
    <SimulatorLayout
      leftHeading={'Publish on WhatsApp'}
      leftHeadingIcon={
        <img
          src={SHARED_SVGS.LeftArrowBlack}
          alt=""
          onClick={() => {
            setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
          }}
        />
      }
      leftBodyHeading={'View Campaign'}
      leftBodyDescription={
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,"
      }
      rightHeading={'Buyer Journey on WhatsApp'}
      rightBody={
        <SimulatorMobileLayout>{renderSimulator()}</SimulatorMobileLayout>
      }
    />
  );
};
