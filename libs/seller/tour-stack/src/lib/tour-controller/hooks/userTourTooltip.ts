import {
  getActiveTourTooltipIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';

export const useTourTooltip = (primaryProps, step) => {
  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);

  useEffect(() => {
    console.log('currentTourStep : ', step);
    // Step 2: Attach a click listener to advance the tour
    const el = document.querySelector(step?.target as string);

    const handleClick = (e: any) => {
      console.log('Spotlight element clicked, going to next step...');
      primaryProps?.onClick(e);
    };

    if (el && step?.data?.tooltip) {
      console.log('el : ', el);
      el.addEventListener('click', handleClick);
    }

    return () => {
      if (el) {
        el.removeEventListener('click', handleClick);
      }
    };
  }, [currentTourStepIndex, primaryProps, step?.target]);

  return {
    currentTourStepIndex,
  };
};
