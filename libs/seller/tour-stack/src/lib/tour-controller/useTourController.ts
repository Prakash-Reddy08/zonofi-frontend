import {
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getTourDataFromFirbase,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TourTooltipData } from './data/tour-tooltip-data';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useTourController = () => {
  const navigate = useNavigate();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(false);
  const joyrideRef = useRef(null);

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const steps = useMemo(() => {
    return TourTooltipData(
      activeTourTooltipIndex,
      activeChecklistItemIndex,
      tourDataFromFirebase,
      navigate,
    )[activeTourModuleIndex];
  }, [
    activeTourTooltipIndex,
    activeChecklistItemIndex,
    tourDataFromFirebase,
    activeTourModuleIndex,
  ]);

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

  // useEffect(() => {
  //   if (isTourActive) {
  //     let interval: any;

  //     const checkElement = () => {
  //       console.log(
  //         'currentStepIndex: ',
  //         activeTourTooltipIndex,
  //         activeTourModuleIndex
  //       );
  //       const selectors = TourTooltipData(
  //         activeTourTooltipIndex,
  //         activeChecklistItemIndex,
  //         tourDataFromFirebase,
  //         navigate
  //       )[activeTourModuleIndex];
  //       const selector = selectors?.[activeTourTooltipIndex]?.target;

  //       if (!selector) return;

  //       const waitTime =
  //         (activeTourModuleIndex === 0 &&
  //           (activeTourTooltipIndex === 2 || activeTourTooltipIndex === 4)) ||
  //         (activeTourModuleIndex === 0 && activeTourTooltipIndex === 8) ||
  //         (activeTourModuleIndex === 1 &&
  //           (activeTourTooltipIndex === 2 || activeTourTooltipIndex === 4)) ||
  //         (activeTourModuleIndex === 1 && activeTourTooltipIndex === 9)
  //           ? 80
  //           : 200;

  //       interval = setInterval(() => {
  //         setHoldTourRun(true);
  //         const tooltipElement = document.querySelector(selector as string);
  //         console.log('tooltipElement: ', tooltipElement);
  //         if (tooltipElement) {
  //           console.log(
  //             `Step ${activeTourTooltipIndex} element found, running Joyride`,
  //             activeTourModuleIndex
  //           );
  //           setHoldTourRun(false);
  //           clearInterval(interval);
  //         }
  //       }, waitTime);
  //     };
  //     checkElement();
  //     return () => clearInterval(interval);
  //   }
  //   return () => {};
  // }, [
  //   activeTourTooltipIndex,
  //   activeChecklistItemIndex,
  //   activeTourModuleIndex,
  //   isTourActive,
  //   tourDataFromFirebase,
  // ]);

  const waitForElement = useCallback(
    (selector: string, maxRetries = 600): Promise<Element | null> => {
      return new Promise((resolve, reject) => {
        let retryCount = 0;
        const checkInterval = 100;

        const check = () => {
          const element = document.querySelector(selector);

          if (element) {
            resolve(element);
            return;
          }

          retryCount++;
          if (retryCount >= maxRetries) {
            reject('element not found');
            return;
          }

          setTimeout(check, checkInterval);
        };

        check();
      });
    },
    [],
  );

  const selectors = useMemo(() => {
    return TourTooltipData(
      activeTourTooltipIndex,
      activeChecklistItemIndex,
      tourDataFromFirebase,
      navigate,
    )[activeTourModuleIndex];
  }, [
    activeTourTooltipIndex,
    activeChecklistItemIndex,
    tourDataFromFirebase,
    isTourActive,
    activeTourModuleIndex,
  ]);

  useEffect(() => {
    if (!isTourActive || !tourDataFromFirebase) {
      return;
    }

    const selector = selectors?.[activeTourTooltipIndex]?.target;
    setHoldTourRun(true);

    waitForElement(selector as string).then((element) => {
      if (element) {
        setHoldTourRun(false);
      } else {
        console.log('Element not found');
        setHoldTourRun(false);
      }
    });
  }, [selectors]);

  return {
    holdTourRun,
    setHoldTourRun,
    joyrideRef,
    checkDrawerReady,
    steps,
  };
};
