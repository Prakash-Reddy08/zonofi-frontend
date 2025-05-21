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

  const getCardSpacing = (idx: number, totalCards: number) => {
    console.log('totalCards: ', totalCards, ' index : ', idx);
    const containerWidth = 480; // Width of the container
    const cardWidth = 280; // Width of each card
    const maxOffset = 40; // Max horizontal offset between cards

    if (totalCards <= 1) {
      return (containerWidth - cardWidth) / 2; // Center single card
    }

    // Dynamic offset (smaller for more cards)
    const offset = Math.min(
      maxOffset,
      (containerWidth - cardWidth) / (totalCards - 1)
    );

    // Total width occupied by the stack
    const stackWidth = cardWidth + offset * (totalCards - 1);

    // Start X to center the stacked cards
    const startX = (containerWidth - stackWidth) / 2;

    return startX + idx * offset;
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
    setCardStack(
      mainChecklistItems.slice(completedModal - 1, mainChecklistItems.length)
    );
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
