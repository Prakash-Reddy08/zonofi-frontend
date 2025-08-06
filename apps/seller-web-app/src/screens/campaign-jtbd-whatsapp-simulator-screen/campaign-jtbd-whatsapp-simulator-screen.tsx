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

export const CampaignJTBDWhatsappSimulatorScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    changeToZonoMoneySimulator,
    contentIndex,
    leftBodyContent,
    setContentIndex,
    simulatorScreen,
    zonoMoneyUrl,
  } = useCampaignJTBDWhatsappSimulator();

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
  return (
    <SimulatorLayout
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
      leftBodyHeading={leftBodyContent[contentIndex].heading}
      leftBodyDescription={leftBodyContent[contentIndex].description}
      rightHeading={'Buyer Journey on WhatsApp'}
      rightBody={
        <SimulatorMobileLayout>{renderSimulator()}</SimulatorMobileLayout>
      }
    />
  );
};
