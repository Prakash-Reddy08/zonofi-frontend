import {
  dispatch,
  getCurrentTooltipId,
  getCurrentTooltipIndex,
  getIsJTBDTourActive,
  updateCurrentTooltipIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Step } from 'react-joyride';
import { JTBDTooltipData } from './data/jtbd-tooltip-data';

export const useJTBDTourController = () => {
  const joyrideRef = useRef(null);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);
  const [holdTourRun, setHoldTourRun] = useState<boolean>(false);

  const steps = useMemo(() => {
    const stepsData = JTBDTooltipData(currentTooltipId) || [];

    return stepsData?.map((step: Step) => {
      return step;
    });
  }, [currentTooltipId]);

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

  const waitForElement = useCallback(
    (selector: string, maxRetries = 100): Promise<Element | null> => {
      return new Promise((resolve) => {
        let retryCount = 0;
        const checkInterval = 100;

        const check = () => {
          const element = document.querySelector(selector);
          console.log('test: element: ', element);

          if (element) {
            resolve(element);
            return;
          }

          retryCount++;
          if (retryCount >= maxRetries) {
            resolve(null);
            return;
          }

          setTimeout(check, checkInterval);
        };

        check();
      });
    },
    []
  );

  useEffect(() => {
    if (!isJtbdTourActive || !currentTooltipId) {
      return;
    }

    const currentStep = steps?.[currentTooltipIndex];
    if (!currentStep?.target) {
      return;
    }

    const selector = currentStep.target as string;
    setHoldTourRun(true);

    waitForElement(selector).then((element) => {
      if (element) {
        setTimeout(() => {
          setHoldTourRun(false);
        }, 200);
      } else {
        setHoldTourRun(false);
      }
    });
  }, [
    currentTooltipId,
    currentTooltipIndex,
    isJtbdTourActive,
    steps,
    waitForElement,
  ]);

  useEffect(() => {
    if (currentTooltipId) {
      dispatch(updateCurrentTooltipIndex(0));
    }
  }, [currentTooltipId]);

  return {
    checkDrawerReady,
    currentTooltipId,
    currentTooltipIndex,
    holdTourRun,
    isJtbdTourActive,
    joyrideRef,
    setHoldTourRun,
    steps,
  };
};
