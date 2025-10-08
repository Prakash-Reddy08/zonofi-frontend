import React from 'react';
import { Step } from 'react-joyride';
import { PNGS } from '../../assets';

export const JTBDTooltipData = (tooltipConfigKey: string): Step[] => {
  const data: Record<string, Step[]> = {
    'welcome-menu': [
      {
        target:
          '.whatsapp-chat-simulator .whatsapp-chat-item:first-of-type .message-template .button-container button',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '-15px',
            },
          },
        },
        spotlightPadding: 0,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="tertiary-font-regular tour-guide-popup-container-content-description">
              Click on the{' '}
              <span className="tertiary-font-semibold">☰ Menu </span>
              to see Prices, Catalogs, Orders and Ledgers. This Menu can be
              customized for your business.
            </span>
          </div>
        ),
        placement: 'top',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'bottom-center',
          goBack: false,
          image: PNGS.MenuTooltipImage,
        },
      },
    ],
  };

  return data[tooltipConfigKey];
};
