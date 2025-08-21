import React, { useEffect, useState } from 'react';
import { SimulatorScreenEnum } from './interface';

export const useCampaignJTBDWhatsappSimulator = () => {
  const [contentIndex, setContentIndex] = useState<number>(2);
  const [zonoMoneyUrl, setZonoMoneyUrl] = useState<string>('');
  const [simulatorScreen, setSimulatorScreen] = useState<SimulatorScreenEnum>(
    SimulatorScreenEnum.WHATSAPP
  );

  const changeToZonoMoneySimulator = (url: string) => {
    const separator = url.includes('?') ? '&' : '?';
    setZonoMoneyUrl(`${url}${separator}isSimulation=true`);
    setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
    setContentIndex(3);
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'BACK_TO_WHATSAPP_CLICKED') {
        if (event.data?.payload?.goBackToWhatsapp) {
          setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
          setContentIndex(4);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return {
    changeToZonoMoneySimulator,
    contentIndex,
    simulatorScreen,
    setContentIndex,
    setSimulatorScreen,
    setZonoMoneyUrl,
    zonoMoneyUrl,
  };
};
