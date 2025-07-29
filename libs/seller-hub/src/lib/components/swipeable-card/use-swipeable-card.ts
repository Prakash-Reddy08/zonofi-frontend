import { useState, TouchEvent } from 'react';
import { BUTTON_WIDTH } from './swipeable-card-button';

const THRESHOLD = 60;

export interface SwipeButtons {
  element: JSX.Element;
  onPress: () => void;
}

export const useSwipeableCard = ({
  leftButtons,
  rightButtons,
}: {
  leftButtons: SwipeButtons[];
  rightButtons: SwipeButtons[];
}) => {
  const [startX, setStartX] = useState<number | null>(null);
  const [translateX, setTranslateX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isDragging || startX === null) return;
    const deltaX = e.touches[0].clientX - startX;
    setTranslateX(deltaX);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (translateX < -THRESHOLD) {
      setTranslateX(rightButtons.length * -BUTTON_WIDTH); // Snap left for left action buttons
    } else if (translateX > BUTTON_WIDTH) {
      setTranslateX(leftButtons.length * BUTTON_WIDTH); // Snap left for left action buttons
    } else {
      setTranslateX(0); // Not enough swipe, snap back
    }
  };

  // Close card manually (after an action)
  const resetCard = () => setTranslateX(0);

  return {
    translateX,
    resetCard,
    isDragging,
    handleTouchStart,
    handleTouchEnd,
    handleTouchMove,
  };
};
