import {
  getCurrentTooltipId,
  getCurrentTooltipIndex,
  getIsJTBDTourActive,
  getIsSchemesEmpty,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { JTBDTourTooltipData } from './data/jtbd-tout-tooltip-data';

export const useJTBDTourController = () => {
  const navigate = useNavigate();
  const joyrideRef = useRef(null);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);
  const isSchemesEmpty = useAppSelector(getIsSchemesEmpty);
  const [holdTourRun, setHoldTourRun] = useState<boolean>(false);

  const steps = useMemo(() => {
    return JTBDTourTooltipData(currentTooltipId);
  }, [currentTooltipId]);

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

  useEffect(() => {
    if (isJtbdTourActive) {
      let interval: any;

      const checkElement = () => {
        let tooltipId = currentTooltipId;
        if (isSchemesEmpty) {
          tooltipId = 'add-trail-scheme';
        }
        const selectors = JTBDTourTooltipData(tooltipId);
        const selector = selectors[0]?.target;

        if (!selector) return;

        const waitTime = 80;

        interval = setInterval(() => {
          setHoldTourRun(true);
          const tooltipElement = document.querySelector(selector as string);
          if (tooltipElement) {
            setHoldTourRun(false);
            clearInterval(interval);
          }
        }, waitTime);
      };
      checkElement();
      return () => clearInterval(interval);
    }
    return () => {};
  }, [currentTooltipId, isJtbdTourActive, isSchemesEmpty]);

  return {
    checkDrawerReady,
    currentTooltipId,
    currentTooltipIndex,
    holdTourRun,
    isJtbdTourActive,
    joyrideRef,
    navigate,
    setHoldTourRun,
    steps,
  };
};
