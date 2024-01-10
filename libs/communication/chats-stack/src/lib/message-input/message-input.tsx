import React, {
  ChangeEvent,
  FC,
  KeyboardEvent,
  ReactElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  DetailedHTMLProps,
  TextareaHTMLAttributes,
} from 'react';
import {
  COMMS_SVGS,
  CommonMessageInputProps,
  useMessageInputCore,
} from '@zonofi/communication-components';
import { EmojiPickerElementProps } from '../types';
import { useOuterClick, useResizeObserver } from '../helpers';
import './message-input.scss';
import MessageOptionsMenu from '../message-options-menu/message-options-menu';
import { FileUploadOutput, MessageType } from '@zonofi/shared';
import { MessagePreview } from '../message-preview';

export type MessageInputProps = CommonMessageInputProps & {
  /** Option to hide the Send button. */
  hideSendButton?: boolean;
  /** Option to pass in an emoji picker if you want it to be rendered in the input. For more details, refer to the Emoji Pickers section in the docs. */
  emojiPicker?: ReactElement<EmojiPickerElementProps>;
  /** Callback to handle an event when the text value changes. */
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  /** Callback to handle an event when the key is pressed in textarea. */
  onKeyPress?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
} & Omit<
    DetailedHTMLProps<
      TextareaHTMLAttributes<HTMLTextAreaElement>,
      HTMLTextAreaElement
    >,
    | 'className'
    | 'data-testid'
    | 'disabled'
    | 'onChange'
    | 'onKeyPress'
    | 'placeholder'
    | 'ref'
    | 'rows'
    | 'value'
  >;

/**
 * Allows users to compose messages using text and emojis
 * and automatically publish them on PubNub channels upon sending.
 */
export const MessageInput: FC<MessageInputProps> = (
  props: MessageInputProps
) => {
  const {
    actionsAfterInput,
    disabled,
    draftMessage,
    emojiPicker,
    extraActionsRenderer,
    fileUpload,
    hideSendButton,
    onBeforeSend,
    onChange,
    onKeyPress,
    onSend,
    placeholder,
    sendButton,
    senderInfo,
    typingIndicator,
    filePreviewRenderer,
    ...otherTextAreaProps
  } = props;

  const {
    clearInput,
    file,
    setFile,
    isValidInputText,
    loader,
    onError,
    sendMessage,
    setText,
    text,
    theme,
    startTypingIndicator,
    stopTypingIndicator,
    messageType,
    setMessageType,
  } = useMessageInputCore({
    draftMessage,
    senderInfo,
    onSend,
    onBeforeSend,
    typingIndicator,
  });

  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resizeTextAreaEntry = useResizeObserver(inputRef);
  const textAreaWidth = resizeTextAreaEntry?.contentRect.width;
  const pickerRef = useOuterClick(() => {
    if ((event.target as Element).closest('.pn-msg-input__emoji-toggle'))
      return;
    setEmojiPickerShown(false);
  });

  /*
  /* Helper functions
  */

  const autoSize = () => {
    const input = inputRef.current;
    if (!input) return;

    setTimeout(() => {
      input.style.cssText = `height: auto;`;
      input.style.cssText = `height: ${input.scrollHeight}px;`;
    }, 0);
  };

  /*
  /* Event handlers
  */

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const { value: newText } = event.target;
      if (typingIndicator) {
        newText.length ? startTypingIndicator() : stopTypingIndicator();
      }
      onChange && onChange(event);
      setText(newText);
    } catch (e) {
      onError(e);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    try {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
      }
      onKeyPress && onKeyPress(event);
    } catch (e) {
      onError(e);
    }
  };

  const handleFileChange = (file: FileUploadOutput[], msgType: MessageType) => {
    try {
      setMessageType(msgType);
      setFile(file);
    } catch (e) {
      onError(e);
    }
  };

  const handleRemoveFile = (index: number) => {
    autoSize();
    const updatedFiles = [...file];
    updatedFiles.splice(index, 1);
    setFile(updatedFiles);
  };

  const handleSendClick = () => {
    sendMessage();
  };

  const handleEmojiInsertion = useCallback(
    (emoji: { native: string }) => {
      try {
        if (!('native' in emoji)) return;
        setText((text) => text + emoji.native);
        setEmojiPickerShown(false);
        if (inputRef.current) inputRef.current.focus();
      } catch (e) {
        onError(e);
      }
    },
    [onError, setText]
  );

  useEffect(() => {
    autoSize();
  }, [file, textAreaWidth, text]);

  /*
  /* Renderers
  */

  const renderEmojiPicker = () => {
    const title = 'Add an emoji';
    return (
      <>
        <button
          aria-label={title}
          title={title}
          onClick={() => setEmojiPickerShown(true)}
        >
          <COMMS_SVGS.EmojiIcon />
        </button>

        {emojiPickerShown && (
          <div
            className="pn-msg-input__emoji-picker"
            ref={pickerRef}
            style={{ left: 'unset' }}
          >
            {React.cloneElement(emojiPicker, {
              onEmojiSelect: handleEmojiInsertion,
            })}
          </div>
        )}
      </>
    );
  };

  const renderActions = () => (
    <div className="pn-msg-input__icons">
      <div className="pn-msg-input__emoji-toggle">
        {!disabled && emojiPicker && renderEmojiPicker()}
      </div>
      <MessageOptionsMenu handleFileChange={handleFileChange} />
    </div>
  );

  return (
    <div
      className={`pn-msg-input pn-msg-input--${theme} ${
        disabled ? 'pn-msg-input--disabled' : ''
      }`}
    >
      <div className="pn-msg-input__wrapper">
        <textarea
          {...otherTextAreaProps}
          className="pn-msg-input__textarea"
          data-testid="message-input"
          disabled={disabled}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          ref={inputRef}
          rows={1}
          value={text}
        />
        {renderActions()}
        {!hideSendButton && !disabled && (
          <button
            aria-label="Send"
            className={`pn-msg-input__send ${
              isValidInputText() && 'pn-msg-input__send--active'
            }`}
            disabled={loader || disabled}
            onClick={handleSendClick}
            title="Send"
          >
            {loader ? <COMMS_SVGS.SpinnerIcon /> : sendButton}
          </button>
        )}
      </div>
      {file?.length ? (
        <MessagePreview
          type={messageType}
          files={file}
          handleRemoveFile={handleRemoveFile}
        />
      ) : null}
    </div>
  );
};

MessageInput.defaultProps = {
  disabled: false,
  fileUpload: undefined,
  hideSendButton: false,
  placeholder: 'Type message...',
  sendButton: <COMMS_SVGS.Airplane />,
  senderInfo: false,
  typingIndicator: true,
};
