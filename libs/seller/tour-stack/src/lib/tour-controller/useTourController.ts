import {
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getTourDataFromFirbase,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TourTooltipData } from './data/tour-tooltip-data';
import { useEffect, useMemo, useRef, useState } from 'react';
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
    console.log(
      'steps data : ',
      activeTourTooltipIndex,
      activeTourModuleIndex,
      TourTooltipData(
        activeTourTooltipIndex,
        activeChecklistItemIndex,
        tourDataFromFirebase,
        navigate
      )[activeTourModuleIndex]
    );
    return TourTooltipData(
      activeTourTooltipIndex,
      activeChecklistItemIndex,
      tourDataFromFirebase,
      navigate
    )[activeTourModuleIndex];
  }, [activeTourTooltipIndex, activeTourModuleIndex]);

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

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
          activeTourTooltipIndex,
          activeChecklistItemIndex,
          tourDataFromFirebase,
          navigate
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
                activeTourTooltipIndex,
                activeChecklistItemIndex,
                tourDataFromFirebase,
                navigate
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
  }, [activeTourTooltipIndex, activeTourModuleIndex, isTourActive]);

  return {
    holdTourRun,
    setHoldTourRun,
    joyrideRef,
    checkDrawerReady,
    steps,
  };
};
