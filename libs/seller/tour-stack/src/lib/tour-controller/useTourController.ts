import {
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getShowChecklistCompletionModal,
  getTourDataFromFirbase,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TourTooltipData } from './data/tour-tooltip-data';
import { useEffect, useRef, useState } from 'react';

export const useTourController = () => {
  const [holdTourRun, setHoldTourRun] = useState<boolean>(false);
  const joyrideRef = useRef(null);

  const [openModal, setOpenModal] = useState(false);

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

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
        console.log(
          'currentStepIndex: ',
          activeTourTooltipIndex,
          activeTourModuleIndex
        );
        const selectors = TourTooltipData(
          waitForDrawer,
          activeTourTooltipIndex,
          activeChecklistItemIndex,
          tourDataFromFirebase
        )[activeTourModuleIndex];
        const selector = selectors?.[activeTourTooltipIndex]?.target;

        if (!selector) return;

        interval = setInterval(() => {
          const tooltipElement = document.querySelector(selector as string);
          console.log('tooltipElement: ', tooltipElement);
          if (tooltipElement) {
            console.log(
              `Step ${activeTourTooltipIndex} element found, running Joyride`,
              activeTourModuleIndex,
              ' tourData : ',
              TourTooltipData(
                waitForDrawer,
                activeTourTooltipIndex,
                activeChecklistItemIndex,
                tourDataFromFirebase
              )[activeTourModuleIndex]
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
    return () => {};
  }, [activeTourTooltipIndex, activeTourModuleIndex]);

  return {
    holdTourRun,
    setHoldTourRun,
    joyrideRef,
    openModal,
    setOpenModal,
    openModalWithChecklistCompletionStatus,
    waitForDrawer,
    checkDrawerReady,
  };
};
