import React, { ChangeEvent, KeyboardEvent, useRef, useState } from 'react';
import './message-input.scss';
import { Text, View } from '../../common';
import { Avatar } from '../../components';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import { useMessageInput } from '../hooks/use-message-input';
import { CircularProgress } from '@mui/material';
import { SVGS } from '../../assets';
import { ReactComponent as SendMessage } from '@zonofi/svg-icons/send-message.svg';
import { ReactComponent as ExpandMore } from '@zonofi/svg-icons/arrow_down.svg';
import { ReactComponent as ExpandLess } from '@zonofi/svg-icons/arrow_up.svg';

enum ConversationSendMessageDropdown {
  SEND_TO_CUSTOMER = 'sendToCustomer',
  INTERNAL_NOTES = 'internalNotes',
}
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
  const [isMultiline, setIsMultiline] = useState<boolean>(false);

  const [selectedOption, setSelectedOption] =
    useState<ConversationSendMessageDropdown>(
      ConversationSendMessageDropdown.SEND_TO_CUSTOMER
    );

  const [expandedDropdownOptions, setExpandedDropdownOptions] =
    useState<boolean>(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);

  const dropDownOptions: Record<
    ConversationSendMessageDropdown,
    { icon: string; text: string }
  > = {
    [ConversationSendMessageDropdown.SEND_TO_CUSTOMER]: {
      icon: SVGS.UserIcon,
      text: 'Send To Customer',
    },
    [ConversationSendMessageDropdown.INTERNAL_NOTES]: {
      icon: SVGS.Notepad,
      text: 'Internal Notes',
    },
  };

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
        sendMessage?.(selectedOption);
        inputRef.current?.setAttribute('rows', '1');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectMode = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (selectedOption !== key)
      (() => {
        setSelectedOption(key as ConversationSendMessageDropdown);
        setExpandedDropdownOptions(false);
      })();
    else
      (() => {
        if (navigator.vibrate) {
          navigator.vibrate(100);
        }
      })();
  };

  return (
    <View className="message-input">
      <Text
        className={`message-input-mode ${
          expandedDropdownOptions ? 'expanded' : ''
        } font-semibold`}
        onPress={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setExpandedDropdownOptions(true);
        }}
      >
        {expandedDropdownOptions && (
          <>
            <div className="message-input-mode-dropdown-container">
              {Object.entries(dropDownOptions).map(([key, value]) => (
                <span
                  className={`message-input-mode-dropdown-container-item ${
                    selectedOption === key ? 'selected' : ''
                  } font-regular`}
                  key={key}
                  onClick={(e) => handleSelectMode(e, key)}
                >
                  <img
                    src={value.icon}
                    width={20}
                    height={20}
                    alt={`${value.text}-icon`}
                  />
                  {value.text}
                </span>
              ))}
            </div>
            <View
              className="message-input-mode-backdrop"
              onPress={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setExpandedDropdownOptions(false);
              }}
            />
          </>
        )}
        <img src={SVGS.UserIcon} width={14} height={14} alt="user icon" />
        {dropDownOptions[selectedOption].text}
        {!expandedDropdownOptions ? (
          <ExpandMore width={16} height={16} />
        ) : (
          <ExpandLess width={16} height={16} />
        )}
      </Text>
      <View className="message-input-container">
        <View
          className={`message-input-container-input ${
            selectedOption === ConversationSendMessageDropdown.INTERNAL_NOTES
              ? 'notes'
              : ''
          }`}
          style={{
            alignItems: text ? 'flex-end' : 'center',
          }}
        >
          <textarea
            placeholder={`${
              selectedOption === ConversationSendMessageDropdown.INTERNAL_NOTES
                ? 'Send Notes'
                : 'Add a comment'
            }`}
            className={`message-input-container-input-text-area ${
              selectedOption === ConversationSendMessageDropdown.INTERNAL_NOTES
                ? 'notes'
                : ''
            } font-regular`}
            data-testid="message-input"
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
            ref={inputRef}
            rows={1}
            value={text}
          ></textarea>
          {/* <View
            className={`message-input-container-input-right ${
              selectedOption === ConversationSendMessageDropdown.INTERNAL_NOTES
                ? 'notes'
                : ''
            }`}
          >
            <img
              src={SVGS.Attatch}
              alt="Message Input Right"
              width={18}
              height={18}
            />
          </View> */}
        </View>
        <button
          aria-label="Send Message Button"
          className="message-input-container-send"
          onClick={() => sendMessage?.(selectedOption)}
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
    </View>
  );
};
