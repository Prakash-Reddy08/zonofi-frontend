import React from 'react';
import { Step } from 'react-joyride';
import { JTBDTooltipData } from './jtbd-tooltip-data';

export const JTBDTourTooltipData = (tooltipConfigKey: string): Step[] => {
  const tooltip = JTBDTooltipData(tooltipConfigKey);

  return [
    {
      target: tooltip?.target,
      spotlightPadding: tooltip?.spotlightPadding,
      disableOverlay: tooltip?.disableOverlay,
      offset: tooltip?.offset,
      disableBeacon: tooltip?.disableBeacon,
      floaterProps: {
        hideArrow: tooltip?.floaterProps?.hideArrow,
        styles: {
          floaterOpening: {
            left: tooltip?.floaterProps?.styles?.floaterOpening?.left,
            top: tooltip?.floaterProps?.styles?.floaterOpening?.top,
          },
        },
      },
      content: tooltip?.content,
      placement: tooltip?.placement,
      spotlightClicks: tooltip?.spotlightClicks,
      data: {
        moduleStartTooltip: tooltip?.data?.moduleStartTooltip,
        step: tooltip?.data?.step,
        totalSteps: tooltip?.data?.totalSteps,
        buttonName: tooltip?.data?.buttonName,
        onClick: tooltip?.data?.onClick,
        goBack: tooltip?.data?.goBack,
      },
    },
  ];
};
