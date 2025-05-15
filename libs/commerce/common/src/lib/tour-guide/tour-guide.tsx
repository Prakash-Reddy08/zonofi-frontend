import './tour-guide.scss';
import { SHARED_SVGS, CustomSvg } from '@zonofi/shared';
import Joyride, { Step, TooltipRenderProps } from 'react-joyride';
import React, { useEffect, useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import {
  getPauseTourRun,
  useAppSelector,
  dispatch,
  updatePauseTourRun,
  getCurrentTourStepIndex,
  updateCurrentTourStepIndex,
  updateActiveChecklistTaskItem,
  updateCloseDrawer,
} from '@zonofi/seller-rtk-store';

const CustomTooltipComp: React.FC<TooltipRenderProps> = ({
  backProps,
  closeProps,
  continuous,
  index,
  primaryProps,
  skipProps,
  step,
  tooltipProps,
}) => {
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);
  console.log('props : ', {
    backProps,
    closeProps,
    continuous,
    index,
    primaryProps,
    skipProps,
    step,
    tooltipProps,
  });

  useEffect(() => {
    // Step 2: Attach a click listener to advance the tour
    const el = document.querySelector(step?.target as string);

    const handleClick = (e) => {
      console.log('Spotlight element clicked, going to next step...');
      primaryProps?.onClick(e);
    };

    if (el && step?.data?.tooltip) {
      el.addEventListener('click', handleClick);
    }

    return () => {
      if (el) {
        el.removeEventListener('click', handleClick);
      }
    };
  }, [currentTourStepIndex]);

  return (
    <div className="tour-guide-popup-container" {...tooltipProps}>
      {!step?.data?.tooltip && (
        <>
          <div className="tour-guide-popup-container-border" />
          <div className="tour-guide-popup-container-header">
            <span className="primary-font-semibold tour-guide-popup-container-header-steps">
              STEP {step?.data?.step}/{step?.data?.totalSteps}
            </span>
            <div className="tour-guide-popup-container-header-close">
              <CustomSvg
                svg={SHARED_SVGS.ChecklistCloseComp}
                colors={{ fill: '#8C8C8C' }}
                width={20}
                height={20}
              />
            </div>
          </div>
        </>
      )}
      {step?.content}
      {!step?.data?.tooltip && (
        <div
          className={`tour-guide-popup-container-button${
            step?.data?.goBack ? 's' : ''
          }`}
        >
          {step?.data?.goBack && (
            <span
              onClick={(e) => {
                backProps?.onClick(e);
                step?.data?.onClick?.();
              }}
              className="primary-font-semibold tour-guide-popup-container-buttons-secondary"
            >
              Back
            </span>
          )}
          <ZoButton
            onClick={(e) => {
              primaryProps?.onClick(e);
              step?.data?.buttonName !== 'Skip' && step?.data?.onClick?.();
            }}
            className="primary-font-semibold tour-guide-popup-container-buttons-primary"
            disabled={false}
            label={step?.data?.buttonName ? step?.data?.buttonName : 'Next'}
            style={{
              padding: '12px 16px',
              borderRadius: '4px',
              fontSize: '14px',
              lineHeight: '20px',
              background: '#32A7E8',
              color: '#FFFFFF',
            }}
            endIcon={
              <CustomSvg
                svg={SHARED_SVGS.RightArrowComp}
                colors={{ fill: 'white' }}
                width={20}
                height={20}
              />
            }
          />
        </div>
      )}
    </div>
  );
};

export const steps: Step[] = [
  {
    target: '.customer-screen-list-view',
    spotlightPadding: 5,
    content: (
      <div className="tour-guide-popup-container-content">
        <span className="primary-font-semibold tour-guide-popup-container-content-title">
          Review Customer List
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description">
          Here's a list of 20 sample customers. Explore the list to understand
          how customers are structured.
          <br />
          <br />
          <span className="primary-font-regular tour-guide-popup-container-content-description-note">
            <span role="img" aria-label="pointer">
              👉
            </span>{' '}
            Click <span className="primry-font-semibold">Start</span> to explore
            a customer’s profile.
          </span>
        </span>
      </div>
    ),
    placement: 'top-end',
    spotlightClicks: false,
    data: {
      step: 1,
      totalSteps: 2,
      buttonName: 'Start',
      onClick: () => {
        dispatch(updateActiveChecklistTaskItem('View and Edit Customers'));
      },
      goBack: false,
    },
  },
  {
    target:
      '.fixActionColumn.customer-data-table .generic-table.table tbody tr td:nth-child(2) div',
    spotlightPadding: 5,
    content: (
      <div className="tour-guide-popup-container-content">
        <span className="primary-font-semibold tour-guide-popup-container-content-title">
          View Customer
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description">
          <span className="primary-font-semibold">
            Tap on the customer name
          </span>{' '}
          to open their full profile in a drawer view.
        </span>
      </div>
    ),
    placement: 'right',
    spotlightClicks: true,

    data: { step: 2, totalSteps: 2, tooltip: true, goBack: false },
  },
  {
    target: '.customer-details-drawer-container',
    spotlightPadding: 0,
    content: (
      <div className="tour-guide-popup-container-content">
        <span className="primary-font-semibold tour-guide-popup-container-content-title">
          Edit Customer
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description">
          <span className="primry-font-semibold">Tap the pencil icon</span> to
          update fields like Customer Name, assigned team, segment.
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description-note">
          Note: Click on “Skip” to skip the step.
        </span>
      </div>
    ),
    placement: 'left-start',
    spotlightClicks: true,
    offset: 0,
    data: {
      step: 1,
      totalSteps: 2,
      buttonName: 'Skip',
      goBack: true,
      onClick: () => {
        dispatch(updateCloseDrawer(true));
      },
    },
  },
  {
    target: '.customer-details-drawer-close-icon',
    spotlightPadding: 5,
    content: (
      <div className="tour-guide-popup-container-content">
        <span className="primary-font-semibold tour-guide-popup-container-content-title">
          Close Details Drawer
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description">
          Tap on a close icon button to{' '}
          <span className="primary-font-semibold">
            “close the customer details drawer”.
          </span>{' '}
        </span>
      </div>
    ),
    placement: 'left-end',
    spotlightClicks: true,
    data: { step: 2, totalSteps: 2, tooltip: true, goBack: false },
  },
];

export const TourGuide: React.FC<{
  run?: boolean;
}> = ({ run = false }) => {
  const [tourSteps, setTourSteps] = useState<Step[]>();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(true);
  const joyrideRef = React.useRef(null);

  const shouldPauseTourExecution = useAppSelector(getPauseTourRun);
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);

  useEffect(() => {
    console.log(
      'shouldPauseTourExecution: ',
      shouldPauseTourExecution,
      holdTourRun
    );
  }, [shouldPauseTourExecution]);

  useEffect(() => {
    let interval: any;

    const checkElement = () => {
      console.log('currentStepIndex: ', currentTourStepIndex);
      let selector = '';

      switch (currentTourStepIndex) {
        case 0:
          selector = '.customer-screen-list-view';
          break;
        case 1:
          selector =
            '.fixActionColumn.customer-data-table .generic-table.table tbody tr td:nth-child(2) div';
          break;
        case 2:
          selector = '.customer-details-drawer-container';
          break;
        case 3:
          selector = '.customer-details-drawer-close-icon';
          break;
        default:
          return;
      }

      interval = setInterval(() => {
        if (document.querySelector(selector)) {
          console.log(
            `Step ${currentTourStepIndex} element found, running Joyride`
          );
          setTourSteps(steps);
          setHoldTourRun(false);
          dispatch(updatePauseTourRun(false));
          clearInterval(interval);
        }
      }, 300);
    };

    setHoldTourRun(true); // pause until element found
    checkElement();

    return () => clearInterval(interval);
  }, [currentTourStepIndex]);

  return (
    <Joyride
      ref={joyrideRef}
      run={run && !holdTourRun && !shouldPauseTourExecution}
      stepIndex={currentTourStepIndex}
      tooltipComponent={CustomTooltipComp}
      continuous
      disableScrolling
      debug
      spotlightClicks={false}
      disableOverlayClose={true}
      steps={tourSteps}
      callback={(data) => {
        console.log('react-joyride : ', data);
        // handleScrollOffset(data)
        const { action, index, type, status } = data;

        if (type === 'step:after' && action === 'next') {
          dispatch(updateCurrentTourStepIndex(index + 1)); // Go to next step
        }
        if (type === 'step:after' && action === 'prev' && index > 0) {
          dispatch(updateCurrentTourStepIndex(index - 1)); // Go to next step
        }
        if (type === 'step:after' && action === 'skip') {
          dispatch(updateCurrentTourStepIndex(index + 1));
        }
        if (status === 'finished' || status === 'skipped') {
          dispatch(updateCurrentTourStepIndex(0)); // Reset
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
