import React, { ChangeEvent, KeyboardEvent, useRef, useState } from 'react';
import './message-input.scss';
import { Avatar } from '../../components';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { useMessageInput } from '../hooks/use-message-input';
import { CircularProgress } from '@mui/material';

interface MessageInputProps {
  channelId: string;
  conversationId: string;
  handleSendMsg: () => void;
  isLoading?: boolean;
}
export const MessageInput: React.FC<MessageInputProps> = ({
  channelId,
  conversationId,
  handleSendMsg,
  isLoading,
}) => {
  const {
    sendMessage,
    handleInputChange: onInputChange,
    text,
  } = useMessageInput({
    channelId,
    conversationId,
    handleSendMsg,
  });

  const workspace = useAppSelector(getWorkspace);

  const [isMultiline, setIsMultiline] = useState<boolean>(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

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
      if (event.ctrlKey && event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
        inputRef.current?.setAttribute('rows', '1');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="message-input">
      <div className="message-input-icon">
        <Avatar
          id={workspace?.id}
          title={workspace?.profilePic || workspace?.spaceName}
          size={32}
        />
      </div>
      <div className="message-input-input">
        <textarea
          placeholder={'Add a comment'}
          className="message-input-input-text-area primary-font-regular seller-font-size-regular"
          data-testid="message-input"
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          ref={inputRef}
          rows={1}
          value={text}
        ></textarea>
        <div className="message-input-input-activity">
          <button
            aria-label="Send Message Button"
            className={`message-input-input-activity-send primary-font-semibold seller-font-size-medium`}
            onClick={sendMessage}
            disabled={text?.length === 0}
          >
            {isLoading ? (
              <CircularProgress
                size={20}
                classes={{
                  svg: 'message-input-input-activity-send-spinner',
                }}
              />
            ) : (
              'Submit'
            )}
          </button>
          <span className="message-input-input-activity-info primary-font-regular seller-font-size-medium">
            or press “Ctrl+Enter”
          </span>
        </div>
      </div>
    </div>
  );
};
