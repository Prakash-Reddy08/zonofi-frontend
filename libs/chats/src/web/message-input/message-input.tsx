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
} from '../../common';
import './message-input.scss';
import { ReplyTo } from './reply-to';
import { FileUploadOutput, theme } from '@zonofi/common';
import { ChatActionsMenu } from '../chat-actions-menu';
import { useOuterClick } from '../helpers';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { CircularProgress } from '@mui/material';
import { MediaPreview } from './media-preview';

interface MessageInputWebProps extends MessageInputProps {
  handleUploadMedia: (onSuccess: (files: FileUploadOutput[]) => void) => void;
}

export const MessageInput: React.FC<MessageInputWebProps> = ({
  hidden,
  handleUploadMedia,
}) => {
  const {
    disabled,
    handleInputChange: onInputChange,
    sendMessage,
    text,
    isValidInputText,
    inputDisabled,
    loader,
    handleFileChange,
    file,
    messageType,
    setFile,
  } = useMessageInputCore();

  const autoSize = () => {
    const input = inputRef.current;
    if (!input) return;

    setTimeout(() => {
      input.style.cssText = `height: auto;`;
      input.style.cssText = `height: ${input.scrollHeight}px;`;
    }, 0);
  };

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

  const handleRemoveFile = (index: number) => {
    autoSize();
    const updatedFiles = [...file];
    updatedFiles.splice(index, 1);
    setFile(updatedFiles);
  };

  return (
    <div
      className={`msg-input-root ${hidden ? 'msg-input-root__hidden' : ''}`}
      style={{ background: theme.chat.input.container }}
    >
      <ReplyTo />
      <div className="chat-flexRowAlCenter msg-input">
        <ChatActionsMenu onUploadMedia={onUploadMedia} />
        <div className={`wrapper ${disabled ? 'wrapper__disabled' : ''}`}>
          <div className="input">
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
                alignItems:
                  inputRef?.current?.rows === 1 ? 'center' : 'flex-start',
              }}
              disabled={disabled}
            />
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
              {loader ? <CircularProgress /> : <ChatSVGS.Airplane />}
            </button>
          </div>
          {file?.length ? (
            <MediaPreview
              type={messageType}
              files={file}
              handleRemoveFile={handleRemoveFile}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
