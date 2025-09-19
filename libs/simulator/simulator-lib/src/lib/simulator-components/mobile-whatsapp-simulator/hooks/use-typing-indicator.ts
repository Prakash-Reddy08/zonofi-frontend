import { dispatch, updateShowTypingIndicator } from '@zonofi/simulator-store';
import { useCallback, useEffect, useRef } from 'react';

export const useTypingIndicator = () => {
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const setTypingIndicator = useCallback(
    (isTyping: boolean, duration = 15000) => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }

      dispatch(updateShowTypingIndicator(isTyping));

      if (isTyping && duration > 0) {
        typingTimeoutRef.current = setTimeout(() => {
          dispatch(updateShowTypingIndicator(false));
          typingTimeoutRef.current = null;
        }, duration);
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  return { setTypingIndicator };
};
