import { useEffect, useState } from 'react';
import { SimulatorScreenEnum } from './interface';

export const useCampaignJTBDWhatsappSimulator = () => {
  const [index, setIndex] = useState<number>(0);
  const [zonoMoneyUrl, setZonoMoneyUrl] = useState<string>('');
  const [simulatorScreen, setSimulatorScreen] = useState<SimulatorScreenEnum>(
    SimulatorScreenEnum.WHATSAPP
  );

  const leftBodyContent: {
    heading: string;
    description: string | string[];
  }[] = [
    {
      heading: 'Use this channel to talk to known customers',
      description: [
        'Loyal  customers - upsell SKU/ grow basket size',
        'Infrequent customers - nudge & remind them with time-bound offers',
        'Dormant customers - Target and engage offers on past purchases',
        'Potential customers - drive catalog conversation, use Bot to answer questions',
      ],
    },
    {
      heading: 'Try your Bot Agent now',
      description:
        'Instead of Shoot & Hope Broadcast, nudge customers to ask questions on product/ catalog/ offers etc. to drive meaningful conversations. Use engagement data to create targeted campaigns to get enquiries/ orders',
    },
    {
      heading: 'View Catalogue',
      description:
        'Personalize the catalog to customer-specific products basis past purchases/ conversations. Offer option to explore entire 2000+ item catalog',
    },
    {
      heading: 'Add to cart',
      description:
        'Provide customer specific limited time schemes/ prices - automate and personalize entire catalog. Allow ordering through conversations on text msg/ handwritten/ cart workflow',
    },
    {
      heading: 'Order Received',
      description:
        'For any order/ enquiry received, relevant price/ discount order details are automatically acknowledged on WhatsApp',
    },
  ];

  const changeToZonoMoneySimulator = (url: string) => {
    const separator = url.includes('?') ? '&' : '?';
    setZonoMoneyUrl(`${url}${separator}isSimulation=true`);
    setSimulatorScreen(SimulatorScreenEnum.ZONOMONEY);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % leftBodyContent.length);
    }, 15000);

    return () => clearInterval(timer);
  }, [leftBodyContent.length]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'BACK_TO_WHATSAPP_CLICKED') {
        if (event.data?.payload?.goBackToWhatsapp) {
          setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return {
    changeToZonoMoneySimulator,
    index,
    leftBodyContent,
    simulatorScreen,
    setSimulatorScreen,
    setZonoMoneyUrl,
    zonoMoneyUrl,
  };
};
