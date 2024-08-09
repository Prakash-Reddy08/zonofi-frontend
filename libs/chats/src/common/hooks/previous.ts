import { useEffect, useRef } from 'react';

export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();
  const isInitialRender = useRef(true);

  useEffect(() => {
    if (!isInitialRender.current) {
      ref.current = value;
    } else {
      isInitialRender.current = false;
    }
  }, [value]);

  return ref.current;
};
