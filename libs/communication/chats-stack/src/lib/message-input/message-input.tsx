import React, {
  ChangeEvent,
  FC,
  KeyboardEvent,
  ReactElement,
  useEffect,
  useRef,
  DetailedHTMLProps,
  TextareaHTMLAttributes,
} from 'react';
import {
  COMMS_SVGS,
  CommonMessageInputProps,
  useMessageInputCore,
} from '@zonofi/communication-components';
import { EmojiPickerElementProps } from '../types';
import { useResizeObserver } from '../helpers';
import './message-input.scss';
import MessageOptionsMenu from '../message-options-menu/message-options-menu';
import { FileUploadOutput, MessageType } from '@zonofi/shared';
import { MessagePreview } from '../message-preview';
import { TextInput } from '../text-input';

export type MessageInputProps = CommonMessageInputProps & {
  /** Option to hide the Send button. */
  hideSendButton?: boolean;
  /** Option to pass in an emoji picker if you want it to be rendered in the input. For more details, refer to the Emoji Pickers section in the docs. */
  emojiPicker?: ReactElement<EmojiPickerElementProps>;
  /** Callback to handle an event when the text value changes. */
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  /** Callback to handle an event when the key is pressed in textarea. */
  onKeyPress?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  hidden?: boolean;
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
    isThread,
    hidden,
    ...otherTextAreaProps
  } = props;

  const {
    clearInput,
    file,
    setFile,
    isValidInputText,
    loader,
    sendMessage,
    setText,
    text,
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
    isThread,
  });

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resizeTextAreaEntry = useResizeObserver(inputRef);
  const textAreaWidth = resizeTextAreaEntry?.contentRect.width;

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

  const handleInputChange = (newText: string) => {
    if (typingIndicator) {
      newText.length ? startTypingIndicator() : stopTypingIndicator();
    }
    setText(newText);
  };

  const handleFileChange = (file: FileUploadOutput[], msgType: MessageType) => {
    try {
      setMessageType(msgType);
      setFile(file);
    } catch (e) {
      console.error(e);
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

  useEffect(() => {
    autoSize();
  }, [file, textAreaWidth, text]);

  /*
  /* Renderers
  */

  return (
    <div
      className={`pn-msg-input pn-msg-input--light ${
        disabled ? 'pn-msg-input--disabled' : ''
      } ${hidden ? 'pn-msg-input--hidden' : ''}`}
    >
      <div className="pn-msg-input__wrapper">
        <TextInput
          className="pn-msg-input__textarea"
          placeholder="Type message..."
          onInputChange={handleInputChange}
          onEnterPress={sendMessage}
          initialText={text}
          emojiEnabled={true}
          rows={1}
          actions={(clearInput) => (
            <>
              <MessageOptionsMenu handleFileChange={handleFileChange} />
              <button
                aria-label="Send"
                className={`pn-msg-input__send ${
                  isValidInputText() ? 'pn-msg-input__send--active' : ''
                }`}
                disabled={loader || disabled}
                onClick={() => {
                  handleSendClick();
                  clearInput();
                }}
                title="Send"
              >
                {loader ? <COMMS_SVGS.SpinnerIcon /> : <COMMS_SVGS.Airplane />}
              </button>
            </>
          )}
        />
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
