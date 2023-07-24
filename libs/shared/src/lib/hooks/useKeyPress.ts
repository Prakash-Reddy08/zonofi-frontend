import { useCallback, useEffect, useRef } from 'react';

export interface KeyboardItemMetaData {
  keyboardAddToCart: boolean;
  keyboardIsActive: boolean;
  keyboardEditQty: boolean;
  keyboardCallback: (index: number, keyCombination?: string) => void;
  keyboardListIndex: number;
}

type KeyType = 'ArrowUp'| 'ArrowDown'| 'Enter'| 'Backspace' | 'Tab' | 'Escape' | 'Shift'

let activeHandler: any = null;

export const useKeyPress = (
  targetKeys: KeyType[],
  callback: (event: KeyboardEvent) => void,
  disable?: boolean
) => {
  console.log('useKeyPress called');
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (disable) {
        return; // Do nothing if search is not active
      }
      if (targetKeys.includes(event.key as KeyType)) {
        event.preventDefault();
        callbackRef.current(event);
      }
    },
    [targetKeys]
  );

  console.log('activeHandler: ', callbackRef.current);

  useEffect(() => {
    if (activeHandler) {
      document.removeEventListener('keydown', activeHandler);
    }
    document.addEventListener('keydown', handleKeyDown);
    activeHandler = handleKeyDown;
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};

export default useKeyPress;
