// useKeyboardShortcuts.ts
import { useEffect, useCallback, useRef, useState } from 'react';
import { MessageEnvelope } from '@zonofi/common';

interface UseKeyboardShortcutsProps {
  messages: (string | MessageEnvelope)[];
  listRef: React.RefObject<HTMLDivElement>;
  isActive: boolean; // To control when shortcuts are active
  onCreateOrder?: () => void; // Ctrl+F2 handler
}

// Helper function to get all buttons from a message
const getAllButtonsFromMessage = (msg: MessageEnvelope): any[] => {
  const templateButtons = msg?.message?.template?.buttons || [];
  const systemButtons = (msg as any)?.message?.systemButtons || [];
  return [...templateButtons, ...systemButtons];
};

// Helper function to check if message has buttons
const messageHasButtons = (msg: MessageEnvelope): boolean => {
  const buttons = getAllButtonsFromMessage(msg);
  return buttons.length > 0;
};

export const useKeyboardShortcuts = ({
  messages,
  listRef,
  isActive,
  onCreateOrder,
}: UseKeyboardShortcutsProps) => {
  const [focusedMessageIndex, setFocusedMessageIndex] = useState<number>(-1);
  const [focusedButtonIndex, setFocusedButtonIndex] = useState<number>(0);
  const [isKeyboardModeActive, setIsKeyboardModeActive] =
    useState<boolean>(false);
  console.log(isKeyboardModeActive, 'return isKeyboardModeActive ');
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  // Get all messages with buttons (filter out date strings and messages without buttons)
  const messagesWithButtons = messages.filter(
    (msg): msg is MessageEnvelope =>
      typeof msg !== 'string' && messageHasButtons(msg)
  );

  // Register button ref
  const registerButtonRef = useCallback(
    (key: string, element: HTMLButtonElement | null) => {
      if (element) {
        buttonRefs.current.set(key, element);
      } else {
        buttonRefs.current.delete(key);
      }
    },
    []
  );

  // Activate keyboard mode when button is clicked
  const activateKeyboardMode = useCallback(
    (messageIndex: number, buttonIndex: number) => {
      setIsKeyboardModeActive(true);
      setFocusedMessageIndex(messageIndex);
      setFocusedButtonIndex(buttonIndex);
    },
    []
  );

  // Deactivate keyboard mode
  const deactivateKeyboardMode = useCallback(() => {
    setIsKeyboardModeActive(false);
    setFocusedMessageIndex(-1);
    setFocusedButtonIndex(0);
  }, []);

  // Focus the current button
  const focusCurrentButton = useCallback(() => {
    if (
      isKeyboardModeActive &&
      focusedMessageIndex >= 0 &&
      focusedMessageIndex < messagesWithButtons.length
    ) {
      const message = messagesWithButtons[focusedMessageIndex];
      const buttons = getAllButtonsFromMessage(message);

      if (focusedButtonIndex >= 0 && focusedButtonIndex < buttons.length) {
        const key = `${message.timetoken}-${focusedButtonIndex}`;
        const button = buttonRefs.current.get(key);

        if (button) {
          button.focus();
          // Scroll button into view if needed
          button.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }
  }, [
    focusedMessageIndex,
    focusedButtonIndex,
    messagesWithButtons,
    isKeyboardModeActive,
  ]);

  // Focus button when indices change
  useEffect(() => {
    if (isActive && isKeyboardModeActive) {
      focusCurrentButton();
    }
  }, [
    focusedMessageIndex,
    focusedButtonIndex,
    isActive,
    isKeyboardModeActive,
    focusCurrentButton,
  ]);

  // Keyboard event handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // CRITICAL: Only handle when keyboard mode is explicitly active
      if (
        !isActive ||
        !isKeyboardModeActive ||
        messagesWithButtons.length === 0
      )
        return;

      const currentMessage = messagesWithButtons[focusedMessageIndex];
      if (!currentMessage) return;

      const buttons = getAllButtonsFromMessage(currentMessage);
      const buttonsCount = buttons.length;

      // Check if the focused element is actually a button in our chat
      const activeElement = document.activeElement;
      const isButtonFocused =
        activeElement &&
        (activeElement.classList.contains('template-button') ||
          activeElement.classList.contains('system-button'));

      // Only handle Tab/Shift+Tab/Arrows when a button is focused
      if (
        !isButtonFocused &&
        (e.key === 'Tab' || e.key === 'ArrowUp' || e.key === 'ArrowDown')
      ) {
        return; // Don't interfere with normal tab navigation
      }

      // Tab - Navigate to next button in current message
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();

        if (focusedButtonIndex < buttonsCount - 1) {
          setFocusedButtonIndex(focusedButtonIndex + 1);
        } else if (focusedMessageIndex < messagesWithButtons.length - 1) {
          // Move to first button of next message
          setFocusedMessageIndex(focusedMessageIndex + 1);
          setFocusedButtonIndex(0);
        } else {
          // Reached end, deactivate keyboard mode
          deactivateKeyboardMode();
        }
      }

      // Shift+Tab - Navigate to previous button
      if (e.key === 'Tab' && e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();

        if (focusedButtonIndex > 0) {
          setFocusedButtonIndex(focusedButtonIndex - 1);
        } else if (focusedMessageIndex > 0) {
          // Move to last button of previous message
          const prevMessage = messagesWithButtons[focusedMessageIndex - 1];
          const prevButtons = getAllButtonsFromMessage(prevMessage);

          setFocusedMessageIndex(focusedMessageIndex - 1);
          setFocusedButtonIndex(Math.max(0, prevButtons.length - 1));
        } else {
          // Reached beginning, deactivate keyboard mode
          deactivateKeyboardMode();
        }
      }

      // Arrow Down - Navigate to next message template
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();

        if (focusedMessageIndex < messagesWithButtons.length - 1) {
          setFocusedMessageIndex(focusedMessageIndex + 1);
          setFocusedButtonIndex(0);
        }
      }

      // Arrow Up - Navigate to previous message template
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();

        if (focusedMessageIndex > 0) {
          setFocusedMessageIndex(focusedMessageIndex - 1);
          setFocusedButtonIndex(0);
        }
      }

      // Ctrl+F2 - Navigate to Create Order
      if (e.ctrlKey && e.key === 'F2') {
        e.preventDefault();
        e.stopPropagation();

        if (onCreateOrder) {
          onCreateOrder();
        } else {
          // Find "Create Order" button in messages
          for (let i = 0; i < messagesWithButtons.length; i++) {
            const message = messagesWithButtons[i];
            const allButtons = getAllButtonsFromMessage(message);

            const createOrderIndex = allButtons.findIndex(
              (btn: any) =>
                btn.text?.toLowerCase().includes('create order') ||
                btn.action === 'create-order'
            );

            if (createOrderIndex !== -1) {
              setIsKeyboardModeActive(true);
              setFocusedMessageIndex(i);
              setFocusedButtonIndex(createOrderIndex);
              break;
            }
          }
        }
      }

      // Enter - Click focused button
      if (e.key === 'Enter') {
        const key = `${currentMessage.timetoken}-${focusedButtonIndex}`;
        const button = buttonRefs.current.get(key);

        if (button) {
          e.preventDefault();
          e.stopPropagation();
          button.click();
        }
      }

      // Escape - Deactivate keyboard mode
      if (e.key === 'Escape') {
        e.preventDefault();
        deactivateKeyboardMode();
        listRef.current?.focus();
      }
    },
    [
      isActive,
      isKeyboardModeActive,
      messagesWithButtons,
      focusedMessageIndex,
      focusedButtonIndex,
      onCreateOrder,
      listRef,
      deactivateKeyboardMode,
    ]
  );

  // Handle click outside - deactivate keyboard mode
  const handleClickOutside = useCallback(
    (e: MouseEvent) => {
      if (!isKeyboardModeActive) return;

      const target = e.target as HTMLElement;
      const isButtonClick =
        target.classList.contains('template-button') ||
        target.classList.contains('system-button') ||
        target.closest('.template-button') ||
        target.closest('.system-button');

      // If clicking outside buttons, deactivate keyboard mode
      if (!isButtonClick) {
        deactivateKeyboardMode();
      }
    },
    [isKeyboardModeActive, deactivateKeyboardMode]
  );

  // Attach event listeners
  useEffect(() => {
    if (isActive && listRef.current) {
      const element = listRef.current;
      element.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);

      return () => {
        element.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
    return undefined;
  }, [isActive, handleKeyDown, handleClickOutside, listRef]);

  return {
    focusedMessageIndex,
    focusedButtonIndex,
    registerButtonRef,
    setFocusedMessageIndex,
    setFocusedButtonIndex,
    getAllButtonsFromMessage,
    activateKeyboardMode,
    deactivateKeyboardMode,
    isKeyboardModeActive,
  };
};
