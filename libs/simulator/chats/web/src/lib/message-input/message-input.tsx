import React, {
  ChangeEvent,
  KeyboardEvent,
  useCallback,
  useRef,
  useState,
} from 'react';
import {
  ChatSVGS,
  MessageInputProps,
  chatStyles,
  useMessageInputCore,
} from '@zonofi/simulator-chats-common';
import './message-input.scss';
import { ReplyTo } from './reply-to';
import { FileUploadOutput, theme } from '@zonofi/simulator-common';
import { ChatActionsMenu } from '../chat-actions-menu';
import { useOuterClick } from '../helpers';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { CircularProgress } from '@mui/material';
import { MediaPreview } from './media-preview';
import { useAppSelector, getCurrentChannelId } from '@zonofi/simulator-store';
import { ConnectedAccountsDisplay } from '../connected-accounts-display/connected-accounts-display';

interface MessageInputWebProps extends MessageInputProps {
  handleUploadMedia: (onSuccess: (files: FileUploadOutput[]) => void) => void;
  onCustomerLocked: () => void;
  showChatActionMenu?: boolean;
  footerRef?: React.RefObject<HTMLDivElement>;
}

export const MessageInput: React.FC<MessageInputWebProps> = ({
  hidden,
  handleUploadMedia,
  onCustomerLocked,
  channelId: subChannelId,
  showChatActionMenu = true,
  footerRef,
}) => {
  const channel = useAppSelector(getCurrentChannelId);
  const channelId = subChannelId || channel;

  const {
    disabled,
    handleInputChange: onInputChange,
    sendMessage,
    text,
    isValidInputText,
    inputDisabled,
    loader,
    file,
    handleFileChange,
    handleRemoveFile,
  } = useMessageInputCore({ channelId });

  const autoSize = () => {
    const input = inputRef.current;
    if (!input) return;

    setTimeout(() => {
      const toKebabCase = (str) => str.replace(/([A-Z])/g, '-$1').toLowerCase();

      const fontStyles = Object.entries(chatStyles.fontRegular14Primary)
        .map(([key, value]) => `${toKebabCase(key)}: ${value};`)
        .join(' ');
      input.style.cssText = `
        height: auto;
        background: ${theme.chat.input.background};
        padding-right: ${text ? '85px' : '40px'};
        ${fontStyles}`;

      input.style.cssText = `height: ${input.scrollHeight}px; background: ${
        theme.chat.input.background
      }; background-color: ${theme.chat.input.background}; padding-right: ${
        text ? '85px' : '40px'
      }; ${fontStyles}`;
    }, 0);
  };

  const [isMultiline, setIsMultiline] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.input__emoji-toggle')) return;
    setEmojiPickerShown(false);
  });

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const { value: newText } = event.target;
      onInputChange(newText);
      const textarea = inputRef.current;

      if (textarea) {
        if (textarea.scrollHeight > textarea.clientHeight) {
          setIsMultiline(true); // Content has flowed to a second line
        } else {
          setIsMultiline(false); // Content fits on a single line
        }
      }
      event.target.style.height = 'auto';
      event.target.style.height = event.target.scrollHeight + 'px';
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    try {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
        inputRef.current?.setAttribute('rows', '1');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEmojiInsertion = useCallback(
    (emoji: { native: string }) => {
      try {
        if (!('native' in emoji)) return;
        onInputChange(text + emoji.native);
        setEmojiPickerShown(false);
        if (inputRef.current) inputRef.current.focus();
      } catch (e) {
        console.error(e);
      }
    },
    [text, onInputChange]
  );

  const onUploadMedia = () => handleUploadMedia(handleFileChange);

  const onRemoveFile = (index: number) => {
    autoSize();
    handleRemoveFile(index);
  };

  return (
    <div
      className={`msg-input-root ${hidden ? 'msg-input-root__hidden' : ''}`}
      style={{ background: theme.chat.input.container }}
      ref={footerRef}
    >
      <ReplyTo channelId={subChannelId} />
      <div
        className="chat-flexRowAlCenter msg-input"
        style={{
          alignItems: !isMultiline ? 'center' : 'flex-start',
        }}
      >
        {showChatActionMenu && (
          <div className="message-chat-action-menu-container">
            <ChatActionsMenu
              onUploadMedia={onUploadMedia}
              onCustomerLocked={onCustomerLocked}
            />
          </div>
        )}
        <div className={`wrapper ${disabled ? 'wrapper__disabled' : ''}`}>
          <div
            className="input comms-font-size-regular"
            style={{
              alignItems: !isMultiline ? 'center' : 'flex-start',
              border: `1px solid #d9d9d9`,
            }}
          >
            <div
              style={{
                background: theme.chat.input.background,
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                width: '100%',
                borderRadius: '8px',
                boxSizing: 'border-box',
              }}
            >
              <div
                className="msg-input__textarea-container"
                style={{ backgroundColor: theme.chat.input.background }}
              >
                <textarea
                  placeholder={
                    disabled
                      ? 'You can send only template messages'
                      : 'Type message...'
                  }
                  className="msg-input__textarea comms-font-size-regular"
                  data-testid="message-input"
                  onChange={handleInputChange}
                  onKeyDown={handleKeyPress}
                  ref={inputRef}
                  rows={1}
                  value={text}
                  style={{
                    ...chatStyles.fontRegular14Primary,
                    background: theme.chat.input.background,
                    backgroundColor: theme.chat.input.background,
                    paddingRight: text ? '85px' : '40px',
                  }}
                  disabled={disabled}
                >
                  {/* {getConnectedWabaAccountsResponse?.data?.length &&
              getConnectedWabaAccountsResponse?.data?.length > 1 && ( */}
                </textarea>
                <span
                  style={{
                    display: 'flex',
                    position: 'absolute',
                    top: '7px',
                    right: '8px',
                    // position: 'absolute',
                    // right: '55px',
                    // top: '50%',
                    // transform: 'translateY(-50%)',
                    color: theme.text.secondary,
                    background: theme.chat.input.background,
                    cursor: 'pointer',
                    flex: 1,
                  }}
                >
                  <ConnectedAccountsDisplay variant="input" onBack={() => {}} />
                </span>
              </div>
              <MediaPreview files={file} handleRemoveFile={onRemoveFile} />
            </div>
            {/* )} */}
          </div>
          <div className="input__emoji-msgSend-container">
            <div className="input__emoji-toggle">
              <button
                aria-label={'Add an emoji'}
                title={'Add an emoji'}
                onClick={() => setEmojiPickerShown(true)}
                disabled={disabled}
              >
                <img src={ChatSVGS.Emoji} alt="emoji-picker" />
              </button>

              {emojiPickerShown && (
                <div
                  className="input__emoji-picker"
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
            <button
              aria-label="Send"
              className={`${isValidInputText() ? 'send__active' : 'send'}`}
              disabled={inputDisabled}
              onClick={sendMessage}
              title="Send"
              style={{
                color: inputDisabled
                  ? theme.text.secondary
                  : theme.text.highlight,
              }}
            >
              {loader ? <CircularProgress size={20} /> : <ChatSVGS.Airplane />}
            </button>
          </div>
          {/* <MediaPreview files={file} handleRemoveFile={onRemoveFile} /> */}
        </div>
      </div>
    </div>
  );
};
