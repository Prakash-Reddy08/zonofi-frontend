import {
  dispatch,
  getActiveChecklistItemIndex,
  getCurrentTourStepIndex,
  getPauseTourRun,
  getShowChecklistCompletionModal,
  updatePauseTourRun,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TourTooltipData } from './data/tour-tooltip-data';
import { useEffect, useRef, useState } from 'react';
import { Step } from 'react-joyride';

export const useTourController = () => {
  const [tourSteps, setTourSteps] = useState<Step[]>();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(true);
  const joyrideRef = useRef(null);

  const [openModal, setOpenModal] = useState(false);

  const shouldPauseTourExecution = useAppSelector(getPauseTourRun);
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);
  const activeItemIndex = useAppSelector(getActiveChecklistItemIndex);
  // const activeChecklistCategoryIndex = useAppSelector(
  //   getActiveChecklistTaskItem
  // );
  // const checklistData = useAppSelector(getTourDataFromFirbase);
  const openModalWithChecklistCompletionStatus = useAppSelector(
    getShowChecklistCompletionModal
  );

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

  const waitForDrawer = async (target: string) => {
    const maxAttempts = 10;
    let attempts = 0;

    return new Promise((resolve, reject) => {
      const interval = setInterval(() => {
        attempts++;
        if (checkDrawerReady(target)) {
          clearInterval(interval);
          console.log('found selector : .joyride-edit-customer-drawer');
          resolve(true);
        } else if (attempts >= maxAttempts) {
          clearInterval(interval);
          reject(new Error('Drawer did not load in time'));
        }
      }, 300);
    });
  };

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
          selector = '.customer-details-drawer-container';
          break;
        case 4:
          selector = '.joyride-edit-customer-drawer';
          break;
        case 5:
          selector = '.customer-details-drawer-close-icon';
          break;
        case 6:
          selector = '.joyride-add-customer-selector';
          break;
        default:
          return;
      }

      interval = setInterval(() => {
        if (document.querySelector(selector)) {
          console.log(
            `Step ${currentTourStepIndex} element found, running Joyride`,
            activeItemIndex,
            ' tourData : ',
            TourTooltipData[activeItemIndex]
          );
          setTourSteps(TourTooltipData[activeItemIndex] || []);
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

  return {
    tourSteps,
    setTourSteps,
    holdTourRun,
    setHoldTourRun,
    joyrideRef,
    openModal,
    setOpenModal,
    shouldPauseTourExecution,
    currentTourStepIndex,
    activeItemIndex,
    openModalWithChecklistCompletionStatus,
    waitForDrawer,
    checkDrawerReady,
  };
};
