import { useCallback, useEffect, useRef } from 'react';

export interface KeyboardItemMetaData {
  keyboardAddToCart: boolean;
  keyboardIsActive: boolean;
  keyboardEditQty: boolean;
  keyboardCallback: (index: number, keyCombination?: string) => void;
  keyboardListIndex: number;
}

type KeyType = 'ArrowUp'| 'ArrowDown'| 'Enter'| 'Backspace' | 'Tab' | 'Escape' | 'Shift' | 's'

export const useKeyPress = (
  targetKeys: KeyType[],
  callback: (event: KeyboardEvent) => void,
  disable?: boolean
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
    if(!disable){
        document.addEventListener('keydown', handleKeyDown);
        return () => {
          document.removeEventListener('keydown', handleKeyDown);
        };
      }
      return ()=>{}
  }, [handleKeyDown]);
};

export default useKeyPress;
