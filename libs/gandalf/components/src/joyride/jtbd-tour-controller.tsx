import React from 'react';
import { useJTBDTourController } from './use-jtbd-tour-controller';
import Joyride from 'react-joyride';
import { JTBDTourTooltip } from './components/jtbd-tour-tooltip';
import './jtbd-tour-controller.scss';
import {
  dispatch,
  updateCurrentTooltipId,
  updateCurrentTooltipIndex,
} from '@zonofi/seller-rtk-store';

export const JTBDTourController: React.FC = () => {
  const {
    currentTooltipId,
    currentTooltipIndex,
    holdTourRun,
    isJtbdTourActive,
    joyrideRef,
    setHoldTourRun,
    steps,
  } = useJTBDTourController();

  console.log('test: joyride controller trigger');

  return (
    <Joyride
      ref={joyrideRef}
      key={`${currentTooltipId}-${currentTooltipIndex}`}
      steps={steps}
      tooltipComponent={JTBDTourTooltip}
      run={isJtbdTourActive && !holdTourRun && !!currentTooltipId}
      stepIndex={currentTooltipIndex}
      continuous
      disableScrolling
      debug
      spotlightClicks={false}
      disableOverlayClose={false}
      disableScrollParentFix={true}
      callback={(data) => {
        const { action, index, type, status } = data;
        console.log('test: data: ', data);

        if (status === 'running') {
          // This handles when we manually update the step index
          if (index !== currentTooltipIndex) {
            return;
          }
        }

        if (type === 'step:after') {
          if (action === 'next') {
            dispatch(updateCurrentTooltipIndex(index + 1));
          } else if (action === 'prev' && index > 0) {
            dispatch(updateCurrentTooltipIndex(index - 1));
          } else if (action === 'close' && status === 'running') {
            setHoldTourRun(true);
            dispatch(updateCurrentTooltipId(''));
            dispatch(updateCurrentTooltipIndex(1));
          }
        } else if (type === 'tour:end') {
          if (status === 'finished' || status === 'skipped') {
            dispatch(updateCurrentTooltipId(''));
            dispatch(updateCurrentTooltipIndex(1));
          }
          // Don't do anything for 'skipped' status since we handle skips manually
        }
      }}
      floaterProps={{
        disableAnimation: true,
        disableFlip: true,
      }}
      styles={{
        options: {
          zIndex: 100000,
        },
        spotlightLegacy: {
          backgroundColor: 'transparent',
          borderRadius: 4,
        },
        spotlight: {
          borderRadius: 4,
        },
        tooltipContainer: {
          position: 'absolute',
        },
      }}
    />
  );
};
