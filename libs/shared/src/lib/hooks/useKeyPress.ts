import { useCallback, useEffect, useRef } from 'react';

export interface KeyboardItemMetaData {
  keyboardAddToCart: number;
  keyboardIsActive: boolean;
  keyboardEditQty: boolean;
  keyboardCallback: (index: number) => void;
  keyboardListIndex: number;
}

type KeyType = 'ArrowUp'| 'ArrowDown'| 'Enter'| 'Backspace'

let activeHandler: any = null;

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

  console.log("activeHandler: ", activeHandler)

  useEffect(() => {
    if(activeHandler){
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
