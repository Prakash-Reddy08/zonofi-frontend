import { COMMS_SVGS } from '@zonofi/communication-components';
import React, {
  ChangeEvent,
  useRef,
  useState,
  KeyboardEvent,
  useCallback,
  useEffect,
} from 'react';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { useOuterClick } from '../helpers';
import './text-input.scss';

interface TextInputProps {
  className: string;
  initialText?: string;
  onInputChange?: (text: string) => void;
  onEnterPress?: () => void;
  placeholder?: string;
  emojiEnabled?: boolean;
  actions?: (clear: () => void) => JSX.Element;
}

export const TextInput: React.FC<TextInputProps> = ({
  className,
  initialText = '',
  onInputChange,
  onEnterPress,
  placeholder = '',
  emojiEnabled = false,
  actions,
}) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(initialText);
  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.pn-input__emoji-toggle')) return;
    setEmojiPickerShown(false);
  });

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const { value: newText } = event.target;
      setText(newText);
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
        setText('');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEmojiInsertion = useCallback(
    (emoji: { native: string }) => {
      try {
        if (!('native' in emoji)) return;
        onInputChange && onInputChange(text + emoji.native);
        setText((text) => text + emoji.native);
        setEmojiPickerShown(false);
        if (inputRef.current) inputRef.current.focus();
      } catch (e) {
        console.error(e);
      }
    },
    [setText]
  );

  const clearInput = () => {
    setText('');
  };

  return (
    <div className="pn-input">
      <textarea
        placeholder={placeholder}
        className={className}
        data-testid="message-input"
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        ref={inputRef}
        rows={1}
        value={text}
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
              {React.cloneElement(<Picker data={emojiData} />, {
                onEmojiSelect: handleEmojiInsertion,
              })}
            </div>
          )}
        </div>
      )}
      {actions && actions(clearInput)}
    </div>
  );
};
