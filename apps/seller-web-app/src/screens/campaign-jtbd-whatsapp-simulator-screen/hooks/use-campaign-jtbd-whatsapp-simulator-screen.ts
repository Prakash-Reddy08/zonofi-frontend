import { useState } from 'react';
import { SimulatorScreenEnum } from './interface';

export const useCampaignJTBDWhatsappSimulator = () => {
  const [zonoMoneyUrl, setZonoMoneyUrl] = useState<string>('');
  const [simulatorScreen, setSimulatorScreen] = useState<SimulatorScreenEnum>(
    SimulatorScreenEnum.WHATSAPP
  );

  const changeToZonoMoneySimulator = (url: string) => {
    setZonoMoneyUrl(url);
    setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
  };

  return {
    changeToZonoMoneySimulator,
    simulatorScreen,
    setSimulatorScreen,
    setZonoMoneyUrl,
    zonoMoneyUrl,
  };
};
