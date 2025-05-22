import { useCallback, useEffect, useState } from 'react';
import { mainChecklistItems } from '../constants';
import {
  getActiveTourModuleIndex,
  getShowChecklistCompletionModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { setTime } from 'react-datepicker/dist/date_utils';

export const useTourCompletionModal = () => {
  const openCompletionModal = useAppSelector(getShowChecklistCompletionModal);
  const currentChecklistModule = useAppSelector(getActiveTourModuleIndex);
  const completedModal = useAppSelector(getShowChecklistCompletionModal) ?? 0;

  const [cardStack, setCardStack] = useState(mainChecklistItems);
  const [isAnimating, setIsAnimating] = useState(false);

  const toKebabCase = (str: string) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  const completeCurrentTour = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    // Animation completes after 600ms
    setTimeout(() => {
      setIsAnimating(false);
    }, 2500);
  };

  const getCardSpacing = (
    positionInStack: number,
    totalVisibleCards: number
  ) => {
    const containerWidth = 480;
    const cardWidth = 280;
    const maxOffset = 60;

    // Calculate offset based on number of visible cards
    const offset = Math.min(
      maxOffset,
      (containerWidth - cardWidth) / Math.max(1, totalVisibleCards - 1)
    );

    // For a single card or the first card in stack, center it
    if (totalVisibleCards <= 1 || positionInStack === 0) {
      return (containerWidth - cardWidth) / 2;
    }

    // Calculate the total width of the stack
    const stackWidth = cardWidth + offset * (totalVisibleCards - 1);

    // Calculate starting position to center the entire stack
    const startX = (containerWidth - stackWidth) / 2;

    console.log('getSpacingData : ', {
      stackWidth,
      startX,
      positionInStack,
      offset,
    });

    // Position each card with consistent offsets from the left
    return (
      startX + positionInStack * offset - (positionInStack === 0 ? 90 : 20)
    );
  };

  let currentStage;
  let restartJourney;

  switch (openCompletionModal) {
    case 1:
      currentStage = 1;
      restartJourney = 'Customer';
      break;
    case 2:
      currentStage = 2;
      restartJourney = 'Product';
      break;
    case 3:
      currentStage = 3;
      restartJourney = null;
      break;
    case 4:
      currentStage = 4;
      restartJourney = 'Campaign';
      break;
    default:
      currentStage = null;
      restartJourney = null;
      break;
  }

  useEffect(() => {
    console.log(
      'currentChecklistModule: ',
      currentChecklistModule,
      'mainChecklistItems length: ',
      mainChecklistItems.length,
      ' slice : ',
      mainChecklistItems.slice(
        currentChecklistModule,
        mainChecklistItems.length
      )
    );
    setCardStack(mainChecklistItems.slice(completedModal - 1));
  }, [completedModal]);

  return {
    currentStage,
    restartJourney,
    cardStack,
    toKebabCase,
    isAnimating,
    setIsAnimating,
    completeCurrentTour,
    getCardSpacing,
  };
};
