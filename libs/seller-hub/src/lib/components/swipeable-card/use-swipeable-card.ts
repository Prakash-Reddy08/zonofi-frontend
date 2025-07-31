import { useState, TouchEvent } from 'react';

const THRESHOLD = 60;
export const BUTTON_WIDTH = 80;
export interface SwipeButtons {
  element: JSX.Element;
  onPress: () => void;
  buttonWidth?: number;
}

export const useSwipeableCard = ({
  leftButton,
  rightButton,
}: {
  leftButton?: SwipeButtons;
  rightButton?: SwipeButtons;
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
      setTranslateX(-(rightButton?.buttonWidth ?? BUTTON_WIDTH)); // Snap left for left action buttons
    } else if (translateX > BUTTON_WIDTH) {
      setTranslateX(leftButton?.buttonWidth ?? BUTTON_WIDTH); // Snap left for left action buttons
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
