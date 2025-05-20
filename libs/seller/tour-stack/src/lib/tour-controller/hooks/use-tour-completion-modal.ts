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

  const [cardStack, setCardStack] = useState(mainChecklistItems);
  const [isAnimating, setIsAnimating] = useState(false);

  const toKebabCase = (str: string) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  const completeCurrentTour = () => {
    if (isAnimating) setTimeout(() => {}, 1000);

    setTimeout(() => setIsAnimating(true), 5000);
    // Animation completes after 600ms
    setTimeout(() => {
      setIsAnimating(false);
    }, 2000);
  };

  const getCardSpacing = (idx: number, totalCards: number) => {
    const containerWidth = 480; // Match your container width
    const cardWidth = 280; // Your card width
    const maxSpacing = 90; // Maximum spacing between cards

    if (totalCards <= 1) {
      // Center single card
      return (containerWidth - cardWidth) / 2;
    }

    // Calculate available space after accounting for card widths
    const availableSpace = containerWidth - totalCards * cardWidth;
    // Distribute space evenly between cards
    const spacing = Math.min(maxSpacing, availableSpace / (totalCards - 1));

    // Calculate position with centered alignment
    return (
      idx * (cardWidth + spacing) -
      ((totalCards - 1) * (cardWidth + spacing)) / 2 +
      containerWidth / 2 -
      cardWidth / 2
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
    setCardStack(
      mainChecklistItems.slice(
        currentChecklistModule,
        mainChecklistItems.length
      )
    );
  }, [currentChecklistModule]);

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
