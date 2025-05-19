import { useCallback, useEffect, useState } from 'react';
import { mainChecklistItems } from '../constants';
import {
  getChecklistSidebarCompletionStatus,
  getUserId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const useTourCompletionModal = (
  openModalWithChecklistCompletionStatus
) => {
  const { completedChecklist } = openModalWithChecklistCompletionStatus;

  const [completionStatus, setCompletionStatus] = useState<any>({});
  const [activeChecklistItem, setActiveChecklistItem] = useState<number | null>(
    0
  );

  const [cardStack, setCardStack] = useState(mainChecklistItems);
  const [topCardIndex, setTopCardIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const userId = useAppSelector(getUserId);
  const updatedChecklistItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  )[userId];

  const toKebabCase = (str: string) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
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

  switch (completedChecklist) {
    case 'Build Customer List':
      currentStage = 1;
      restartJourney = 'Customer';
      break;
    case 'Create Your Digital Catalog':
      currentStage = 2;
      restartJourney = 'Product';
      break;
    case 'Set Up WABA':
      currentStage = 3;
      restartJourney = null;
      break;
    case 'Launch Your Campaign':
      currentStage = 4;
      restartJourney = 'Campaign';
      break;
    default:
      currentStage = null;
      restartJourney = null;
      break;
  }

  useEffect(() => {
    if (!updatedChecklistItems || updatedChecklistItems.length === 0) return;

    setCompletionStatus((prev) => {
      let newStatus = { ...prev };

      // Check Build Customer List (first 3 items)
      const buildCustomerCompleted = updatedChecklistItems
        .slice(0, 3)
        .every((item) => item?.isCompleted === true);
      newStatus['Build Customer List'] = buildCustomerCompleted;

      // Check Manage Catalog (next 3 items)
      const manageCatalogCompleted = updatedChecklistItems
        .slice(3, 6)
        .every((item) => item?.isCompleted === true);
      newStatus['Create Your Digital Catalog'] = manageCatalogCompleted;

      // Check Set Up WABA (next 2 items)
      const setupWABACompleted = updatedChecklistItems
        .slice(6, 8)
        .every((item) => item?.isCompleted === true);
      newStatus['Set Up WABA'] = setupWABACompleted;

      // Check Publish Campaign (next 3 items)
      const publishCampaignCompleted = updatedChecklistItems
        .slice(8, 11)
        .every((item) => item?.isCompleted === true);
      newStatus['Launch Your Campaign'] = publishCampaignCompleted;

      return newStatus;
    });
  }, [updatedChecklistItems]);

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
    userId,
    toKebabCase,
    updatedChecklistItems,
    isAnimating,
    setIsAnimating,
  };
};
