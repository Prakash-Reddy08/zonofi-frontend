import { COMMS_SVGS } from '@zonofi/communication-components';
import React, {
  ChangeEvent,
  useRef,
  useState,
  KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
} from 'react';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { useOuterClick } from '../helpers';
import './text-input.scss';
import { ThemeContext } from '@zonofi/shared';
import { isEmpty } from 'lodash';

interface TextInputProps {
  className: string;
  initialText?: string;
  onInputChange?: (text: string) => void;
  onEnterPress?: () => void;
  placeholder?: string;
  emojiEnabled?: boolean;
  rows?: number;
}

export const TextInput: React.FC<TextInputProps> = ({
  className,
  initialText = '',
  onInputChange,
  onEnterPress,
  placeholder = '',
  emojiEnabled = false,
  rows = 1,
}) => {
  const { theme } = useContext(ThemeContext);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const currentRows = inputRef?.current?.getAttribute('rows');

  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const [textAreaHeight, setTextAreaHeight] = useState(0);

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.pn-input__emoji-toggle')) return;
    setEmojiPickerShown(false);
  });

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const { value: newText } = event.target;
      onInputChange(newText);
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    try {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        onEnterPress && onEnterPress();
        inputRef.current?.setAttribute('rows', String(rows));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEmojiInsertion = useCallback(
    (emoji: { native: string }) => {
      try {
        if (!('native' in emoji)) return;
        onInputChange(initialText + emoji.native);
        setEmojiPickerShown(false);
        if (inputRef.current) inputRef.current.focus();
      } catch (e) {
        console.error(e);
      }
    },
    [initialText, onInputChange]
  );

  useEffect(() => {
    const input = inputRef?.current;
    if (input) {
      const { value } = input;
      if (isEmpty(value)) input?.setAttribute('rows', String(rows));
    }
  });

  useEffect(() => {
    if (inputRef) {
      const currentInputRef = inputRef?.current;
      const currentValue = inputRef?.current?.value;
      const currentScrollHeight = inputRef?.current?.scrollHeight;

      if (currentInputRef && currentValue?.length !== 0) {
        if (currentScrollHeight > textAreaHeight && Number(currentRows) < 5) {
          setTextAreaHeight(currentScrollHeight);
          currentInputRef?.setAttribute(
            'rows',
            (Number(currentRows) + 1)?.toString()
          );
        } else if (
          currentScrollHeight < textAreaHeight &&
          Number(currentRows) < 5
        ) {
          setTextAreaHeight(currentScrollHeight);
          currentInputRef?.setAttribute(
            'rows',
            (Number(currentRows) - 1)?.toString()
          );
        }
      }
      if (inputRef?.current && inputRef?.current?.value?.length === 0) {
        setTextAreaHeight(20);
        currentInputRef?.setAttribute('rows', '1');
      }
    }
  }, [
    inputRef,
    inputRef?.current,
    inputRef?.current?.value,
    inputRef?.current?.scrollHeight,
  ]);

  return (
    <div className="pn-input">
      <textarea
        placeholder={placeholder}
        className={className}
        data-testid="message-input"
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        ref={inputRef}
        rows={rows}
        value={initialText}
        style={{
          ...theme.fontConfig.regular,
          fontSize: 14,
          alignItems: inputRef?.current?.rows === 1 ? 'center' : 'flex-start',
        }}
      />
      {emojiEnabled && (
        <div className="pn-input__emoji-toggle">
          <button
            aria-label={'Add an emoji'}
            title={'Add an emoji'}
            onClick={() => setEmojiPickerShown(true)}
          >
            <COMMS_SVGS.EmojiIcon />
          </button>
          {emojiPickerShown && (
            <div
              className="pn-input__emoji-picker"
              ref={pickerRef}
              style={{ left: 'unset' }}
            >
              {React.cloneElement(
                <Picker
                  data={emojiData}
                  theme={'light'}
                  previewPosition={'none'}
                />,
                {
                  onEmojiSelect: handleEmojiInsertion,
                }
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
