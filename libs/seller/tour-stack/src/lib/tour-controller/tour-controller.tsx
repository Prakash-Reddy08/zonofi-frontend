import { Modal } from '@zonofi/shared';
import Joyride, { Step } from 'react-joyride';
import React, { useEffect, useState } from 'react';
import {
  getPauseTourRun,
  useAppSelector,
  dispatch,
  updatePauseTourRun,
  getCurrentTourStepIndex,
  updateCurrentTourStepIndex,
  getShowChecklistCompletionModal,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  getActiveChecklistTaskItem,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { TourToolip } from './components/tour-tooltip';
import { TourCompletionModal } from './components/tour-completion-modal';
import './tour-controller.scss';
import { TourTooltipData } from './data/tour-tooltip-data';

export const TourController: React.FC<{
  run?: boolean;
}> = ({ run = false }) => {
  const [tourSteps, setTourSteps] = useState<Step[]>();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(true);
  const joyrideRef = React.useRef(null);

  const [openModal, setOpenModal] = useState(false);

  const shouldPauseTourExecution = useAppSelector(getPauseTourRun);
  const activeTourIndex = useAppSelector(getPauseTourRun);
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);
  const activeItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const activeChecklistCategoryIndex = useAppSelector(
    getActiveChecklistTaskItem
  );
  const checklistData = useAppSelector(getTourDataFromFirbase);
  const openModalWithChecklistCompletionStatus = useAppSelector(
    getShowChecklistCompletionModal
  );

  useEffect(() => {
    console.log(
      'shouldPauseTourExecution: ',
      shouldPauseTourExecution,
      holdTourRun
    );
  }, [shouldPauseTourExecution]);

  useEffect(() => {
    if (
      openModalWithChecklistCompletionStatus &&
      openModalWithChecklistCompletionStatus?.completedChecklist
    ) {
      console.log(
        'openModalWithChecklistCompletionStatus: ',
        openModalWithChecklistCompletionStatus
      );
      setOpenModal(true);
    } else {
      setOpenModal(false);
      console.log(
        'openModalWithChecklistCompletionStatus close: ',
        openModalWithChecklistCompletionStatus
      );
    }
  }, [openModalWithChecklistCompletionStatus]);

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
        case 4:
          selector = '.joyride-add-customer-selector';
          break;
        default:
          return;
      }

      interval = setInterval(() => {
        if (document.querySelector(selector)) {
          console.log(
            `Step ${currentTourStepIndex} element found, running Joyride`
          );
          setTourSteps([]);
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
    <>
      <Joyride
        ref={joyrideRef}
        run={run && !holdTourRun && !shouldPauseTourExecution}
        stepIndex={currentTourStepIndex}
        tooltipComponent={TourToolip}
        continuous
        disableScrolling
        debug
        spotlightClicks={false}
        disableOverlayClose={true}
        steps={TourTooltipData[activeItemIndex] || []}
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
      <Modal
        open={openModal}
        onClickClose={() => setOpenModal(false)}
        modalContent={
          <TourCompletionModal
            openModalWithChecklistCompletionStatus={
              openModalWithChecklistCompletionStatus
            }
          />
        }
        customModalCloseButtonStyle={{ display: 'none' }}
        customModalStyle={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
          borderRadius: 16,
        }}
      />
    </>
  );
};
