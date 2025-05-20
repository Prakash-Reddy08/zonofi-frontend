import { useCallback, useEffect, useState } from 'react';
import { mainChecklistItems } from '../constants';
import {
  getShowChecklistCompletionModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const useTourCompletionModal = () => {
  const openCompletionModal = useAppSelector(getShowChecklistCompletionModal);

  const [completionStatus, setCompletionStatus] = useState<any>({});
  const [activeChecklistItem, setActiveChecklistItem] = useState<number | null>(
    0
  );

  const [cardStack, setCardStack] = useState(mainChecklistItems);
  const [topCardIndex, setTopCardIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const toKebabCase = (str: string) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  const completeCurrentTour = () => {
    setIsAnimating(true);

    // Mark current card as completed
    // Mark current top card as completed
    setCompletionStatus((prev) => ({
      ...prev,
      [cardStack[topCardIndex].name]: true,
    }));

    setTimeout(() => {
      // Move to next card
      // No need to rotate, just update which card is top
      // The next card will automatically become top since we filter completed cards
      setIsAnimating(false);
    }, 600);
  };

  const rotateCards = useCallback(() => {
    if (isAnimating) return;

    setIsAnimating(true);

    // Animate all cards simultaneously
    setTopCardIndex((prev) => (prev + 1) % cardStack.length);

    // Reset animation lock after transition completes
    setTimeout(() => {
      setIsAnimating(false);
      // Optional: Move first card to end after animation
      setCardStack((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setTopCardIndex(0); // Reset index since we rotated the array
    }, 600); // Match this with your CSS transition duration
  }, [cardStack.length, isAnimating]);

  useEffect(() => {
    setActiveChecklistItem(topCardIndex);
  }, [topCardIndex]);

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
    const timeout = setTimeout(() => {
      setTopCardIndex((prev) => (prev + 1) % mainChecklistItems.length);
    }, 5000); // 5 sec delay before first animation

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (activeChecklistItem === null) {
      setActiveChecklistItem(0);
    } else {
      setActiveChecklistItem(topCardIndex);
    }
  }, []);

  return {
    currentStage,
    restartJourney,
    topCardIndex,
    cardStack,
    setActiveChecklistItem,
    completionStatus,
    activeChecklistItem,
    toKebabCase,
    isAnimating,
    setIsAnimating,
    completeCurrentTour,
  };
};
