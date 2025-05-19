import {
  dispatch,
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getShowChecklistCompletionModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TourTooltipData } from './data/tour-tooltip-data';
import { useEffect, useRef, useState } from 'react';
import { Step } from 'react-joyride';

export const useTourController = () => {
  const [holdTourRun, setHoldTourRun] = useState<boolean>(false);
  const joyrideRef = useRef(null);

  const [openModal, setOpenModal] = useState(false);

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const activeItemIndex = useAppSelector(getActiveChecklistItemIndex);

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
    if (isTourActive) {
      let interval: any;

      const checkElement = () => {
        console.log('currentStepIndex: ', activeTourTooltipIndex);
        let selector = '';

        switch (activeTourTooltipIndex) {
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
          const tooltipElement = document.querySelector(selector);
          console.log('tooltipElement: ', tooltipElement);
          if (tooltipElement) {
            console.log(
              `Step ${activeTourTooltipIndex} element found, running Joyride`,
              activeItemIndex,
              ' tourData : ',
              TourTooltipData(waitForDrawer, activeTourTooltipIndex)[
                activeItemIndex
              ]
            );
            setHoldTourRun(false);
            clearInterval(interval);
          } else {
            setHoldTourRun(true);
          }
        }, 300);
      };
      checkElement();
      return () => clearInterval(interval);
    }
    return;
  }, [activeTourTooltipIndex, activeTourModuleIndex]);

  return {
    holdTourRun,
    setHoldTourRun,
    joyrideRef,
    openModal,
    setOpenModal,
    activeItemIndex,
    openModalWithChecklistCompletionStatus,
    waitForDrawer,
    checkDrawerReady,
  };
};
