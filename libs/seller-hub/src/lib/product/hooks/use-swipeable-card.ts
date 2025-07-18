import { useRef, useState } from 'react';

interface SwipeState {
  [key: number]: {
    translateX: number;
    opacity: number;
  };
}

export const useSwipeableCard = () => {
  const [swipeStates, setSwipeStates] = useState<SwipeState>({});
  const touchStartX = useRef(0);
  const touchCurrentX = useRef(0);
  const isDragging = useRef(false);
  const hasMoved = useRef(false);

  const handleTouchStart = (productId: number, clientX: number) => {
    touchStartX.current = clientX;
    touchCurrentX.current = clientX;
    isDragging.current = true;
    hasMoved.current = false;
  };

  const handleTouchMove = (productId: number, clientX: number) => {
    if (!isDragging.current) return;

    touchCurrentX.current = clientX;
    const deltaX = touchCurrentX.current - touchStartX.current;

    if (Math.abs(deltaX) > 5) hasMoved.current = true;

    if (Math.abs(deltaX) > 15) {
      setSwipeStates((prev) => ({
        ...prev,
        [productId]: {
          ...prev[productId],
          translateX: deltaX,
          opacity: Math.max(0.4, 1 - Math.abs(deltaX) / 200),
        },
      }));
    }
  };

  const handleTouchEnd = (
    productId: number,
    onSwipeLeft?: () => void,
    onSwipeRight?: () => void
  ) => {
    if (!isDragging.current) return;

    const deltaX = touchCurrentX.current - touchStartX.current;
    const threshold = 100;

    if (hasMoved.current && Math.abs(deltaX) > threshold) {
      if (deltaX < 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    }

    setSwipeStates((prev) => ({
      ...prev,
      [productId]: {
        translateX: 0,
        opacity: 1,
      },
    }));

    isDragging.current = false;
    hasMoved.current = false;
    touchStartX.current = 0;
    touchCurrentX.current = 0;
  };

  const getSwipeStyle = (productId: number) => {
    const state = swipeStates[productId] || { translateX: 0, opacity: 1 };
    return {
      transform: `translateX(${state.translateX}px)`,
      opacity: state.opacity,
    };
  };

  const getSwipeTransition = () => {
    return isDragging.current ? 'swipe-dragging' : 'swipe-animating';
  };

  const getSwipeBackground = (productId: number) => {
    const state = swipeStates[productId] || { translateX: 0 };
    const deltaX = state.translateX;

    if (deltaX > 20) return 'swipe-add';
    else if (deltaX < -20) return 'swipe-remove';
    return 'swipe-neutral';
  };

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    getSwipeStyle,
    getSwipeTransition,
    getSwipeBackground,
  };
};
