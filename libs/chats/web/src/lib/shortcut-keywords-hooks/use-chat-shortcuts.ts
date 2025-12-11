import { RefObject, useEffect } from 'react';

export interface UseChatShortcutsProps {
  enabled: boolean;
  bodyRef: RefObject<HTMLElement>;
  onArrowUp?: (e: KeyboardEvent) => void;
  onArrowDown?: (e: KeyboardEvent) => void;
  onShiftTab?: (e: KeyboardEvent) => void;
}

export function useChatShortcuts({
  enabled,
  bodyRef,
  onArrowUp,
  onArrowDown,
  onShiftTab,
}: UseChatShortcutsProps): void {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (!enabled) return;

      // Must be inside chat-body
      if (!bodyRef.current) return;
      const active = document.activeElement as HTMLElement | null;
      if (!active || !bodyRef.current.contains(active)) return;

      // Arrow ↑
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        onArrowUp?.(e);
      }

      // Arrow ↓
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        onArrowDown?.(e);
      }

      // Shift + Tab
      if (e.key === 'Tab' && e.shiftKey) {
        e.preventDefault();
        onShiftTab?.(e);
      }
    }

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [enabled, bodyRef, onArrowUp, onArrowDown, onShiftTab]);
}
