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
import { ReactComponent as SpinnerIcon } from '../icons/spinner.svg';
import { ReactComponent as FileIcon } from '../icons/file.svg';
import { ReactComponent as XCircleIcon } from '../icons/x-circle.svg';
import { ReactComponent as ImageIcon } from '../icons/image.svg';
import './message-input.scss';
import {
  dispatch,
  getEditMessage,
  updateEditMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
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

  const pubnub = usePubNub();
  const editState = useAppSelector(getEditMessage);
  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const resizeTextAreaEntry = useResizeObserver(inputRef);
  const textAreaWidth = resizeTextAreaEntry?.contentRect.width;
  const pickerRef = useOuterClick(() => {
    if ((event.target as Element).closest('.pn-msg-input__emoji-toggle'))
      return;
    setEmojiPickerShown(false);
  });

  useEffect(() => {
    if (editState?.isEdit) {
      const draftMessage = editState?.message?.text || '';
      setText(draftMessage);
    }
  }, [editState]);

  const onEditMessage = async () => {
    if (editState?.message) {
      const { message } = editState;
      try {
        await pubnub.addMessageAction(
          {
            channel: message?.channel || '',
            messageTimetoken: String(message?.timetoken),
            action: { type: 'updated', value: text },
          },
          function (status, response) {
            console.log(status, response);
          }
        );
        dispatch(updateEditMessage({ isEdit: false }));
        clearInput();
      } catch (error) {
        onError(error);
      }
    }
  };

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
        if (editState?.isEdit) {
          onEditMessage();
        } else sendMessage();
        if (fileRef.current) fileRef.current.value = '';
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

  const handleSendClick = () => {
    if (editState?.isEdit) {
      onEditMessage();
    } else sendMessage();
    if (fileRef.current) fileRef.current.value = '';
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

  const handleRemoveFile = () => {
    autoSize();
    setFile(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  useEffect(() => {
    autoSize();
  }, [file, textAreaWidth, text]);

  /*
  /* Renderers
  */

  const renderFileUpload = () => {
    const addTitle = 'Add a file';
    const removeTitle = 'Remove the file';
    return file ? (
      <button
        aria-label={removeTitle}
        title={removeTitle}
        onClick={handleRemoveFile}
      >
        <XCircleIcon />
      </button>
    ) : (
      <>
        <button
          aria-label={addTitle}
          title={addTitle}
          onClick={() => fileRef.current.click()}
        >
          {fileUpload === 'image' ? <ImageIcon /> : <FileIcon />}
        </button>
        <input
          accept={fileUpload === 'image' ? 'image/*' : '*'}
          className="pn-msg-input__fileInput"
          data-testid="file-upload"
          id="file-upload"
          // onChange={handleFileChange}
          ref={fileRef}
          type="file"
        />
      </>
    );
  };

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
            style={actionsAfterInput ? { left: 'unset' } : { right: 'unset' }}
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
      {!disabled && fileUpload && renderFileUpload()}
      {extraActionsRenderer && extraActionsRenderer()}
    </div>
  );

  // const renderFilePreview = () => {
  //   if (filePreviewRenderer) {
  //     return filePreviewRenderer(file);
  //   }

  //   if (!file) {
  //     return null;
  //   }

  //   return (
  //     <div
  //       className="pn-msg-input__file-preview-container"
  //       data-testid="file-preview-container"
  //     >
  //       {file.name}
  //     </div>
  //   );
  // };

  return (
    <div
      className={`pn-msg-input pn-msg-input--${theme} ${
        disabled ? 'pn-msg-input--disabled' : ''
      }`}
    >
      {/* {renderFilePreview()} */}
      <div className="pn-msg-input__wrapper">
        {!actionsAfterInput && renderActions()}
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
        {actionsAfterInput && renderActions()}
        <MessageOptionsMenu handleFileChange={handleFileChange} />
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
            {loader ? <SpinnerIcon /> : sendButton}
          </button>
        )}
      </div>
      {file?.length ? <MessagePreview type={messageType} files={file} /> : null}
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
