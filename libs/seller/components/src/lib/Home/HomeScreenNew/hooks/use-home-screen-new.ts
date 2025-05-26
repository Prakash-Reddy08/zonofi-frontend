import {
  getTourDataFromFirbase,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { resetTourProgress } from '@zonofi/seller-tour-stack';

export const useHomeScreenNew = () => {
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const onResetTour = () => {
    resetTourProgress(tourDataFromFirebase?.map((i) => i?.id));
  };

  // Add this function to calculate completion percentage
  const calculateCompletionPercentage = () => {
    if (tourDataFromFirebase && tourDataFromFirebase?.length === 0) {
      return 0;
    }

    const totalSteps = tourDataFromFirebase.length; // Total number of main checklist items
    const completedSteps = tourDataFromFirebase.filter(
      (value) => value.status === 'completed'
    ).length;
    let res = Math.floor((completedSteps / totalSteps) * 100);
    if (typeof res === 'number') {
      return res;
    }
    return 0;
  };

  return { onResetTour, calculateCompletionPercentage };
};
