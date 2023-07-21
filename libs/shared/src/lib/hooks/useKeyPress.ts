import { useCallback, useEffect, useRef } from 'react';

type KeyType = 'ArrowUp'| 'ArrowDown'| 'Enter'| 'Backspace'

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
      if (targetKeys.includes(event.key as KeyType)) {
        event.preventDefault();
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
