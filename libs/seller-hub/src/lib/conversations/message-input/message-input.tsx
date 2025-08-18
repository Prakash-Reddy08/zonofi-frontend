import React, { ChangeEvent, KeyboardEvent, useRef, useState } from 'react';
import './message-input.scss';
import { View } from '../../common';
import { Avatar } from '../../components';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import { useMessageInput } from '../hooks/use-message-input';
import { CircularProgress } from '@mui/material';
import { SVGS } from '../../assets';
import { ReactComponent as SendMessage } from '@zonofi/svg-icons/send-message.svg';

interface MessageInputProps {
  channelId: string;
  conversationId: string;
  handleSendMsg: () => void;
}
export const MessageInput: React.FC<MessageInputProps> = ({
  channelId,
  conversationId,
  handleSendMsg,
}) => {
  const {
    sendMessage,
    handleInputChange: onInputChange,
    text,
    isValidInputText,
    loader,
    inputDisabled,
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
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
        inputRef.current?.setAttribute('rows', '1');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View className="message-input">
      <View className="message-input-icon">
        <Avatar
          id={workspace?.id}
          title={workspace?.profilePic || workspace?.spaceName}
        />
      </View>
      <View
        className="message-input-input"
        style={{
          alignItems: text ? 'flex-end' : 'center',
        }}
      >
        <textarea
          placeholder={'Add a comment'}
          className="message-input-input-text-area font-regular"
          data-testid="message-input"
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          ref={inputRef}
          rows={1}
          value={text}
        ></textarea>
        <View className="message-input-input-right">
          <img
            src={SVGS.MessageInputRight}
            alt="Message Input Right"
            width={18}
            height={18}
          />
        </View>
      </View>
      <button
        aria-label="Send Message Button"
        className="message-input-send"
        onClick={sendMessage}
        disabled={inputDisabled}
        title="Send Message"
      >
        {loader ? (
          <CircularProgress size={20} />
        ) : (
          <SendMessage
            width={24}
            height={24}
            color={isValidInputText() ? '#007AFF' : '#626F86'}
          />
        )}
      </button>
    </View>
  );
};
