import { useRef, useState } from 'react';

export const useScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (scrollRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (startY.current !== null && scrollRef.current?.scrollTop === 0) {
      const distance = e.touches[0].clientY - startY.current;
      if (distance > 0) {
        e.preventDefault();
        setPullDistance(distance > 120 ? 120 : distance);
      }
    }
  };

  const handleTouchEnd = async () => {
    if (pullDistance > 60 && !isRefreshing) {
      setIsRefreshing(true);
      window.location.reload();
    }
    setPullDistance(0);
    setIsRefreshing(false);
    startY.current = null;
  };
  return {
    scrollRef,
    pullDistance,
    isRefreshing,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};
