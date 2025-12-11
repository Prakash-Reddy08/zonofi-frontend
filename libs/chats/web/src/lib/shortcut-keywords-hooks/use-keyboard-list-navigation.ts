import { useState } from 'react';

export function useKeyboardListNavigation<T>(items: T[] = []) {
  const [index, setIndex] = useState<number>(-1);

  const selectNext = () => {
    setIndex((prev) => {
      if (items.length === 0) return -1;
      return prev < items.length - 1 ? prev + 1 : prev;
    });
  };

  const selectPrev = () => {
    setIndex((prev) => {
      if (items.length === 0) return -1;
      return prev > 0 ? prev - 1 : prev;
    });
  };

  return {
    index,
    selected: items[index] ?? null,
    selectNext,
    selectPrev,
  };
}
