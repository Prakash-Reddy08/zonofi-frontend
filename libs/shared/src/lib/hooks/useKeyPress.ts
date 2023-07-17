import { useCallback, useEffect, useRef } from 'react';

type KeyType = 38 | 40; // 38 is 'ArrowUp', 40 is 'ArrowDown'

export const useKeyPress = (
  targetKeys: KeyType[],
  callback: (event: KeyboardEvent) => void
) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (targetKeys.includes(event.keyCode as KeyType)) {
        callbackRef.current(event);
      }
    },
    [targetKeys]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};

export default useKeyPress;
