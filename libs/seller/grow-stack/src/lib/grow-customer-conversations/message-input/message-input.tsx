import React, { ChangeEvent, KeyboardEvent, useRef, useState } from 'react';
import './message-input.scss';
import { Avatar } from '../../components';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { useMessageInput } from '../hooks/use-message-input';
import { CircularProgress } from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { ConversationSendMessageDropdown } from '../constants';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

interface MessageInputProps {
  channelId: string;
  conversationId: string;
  handleSendMsg: () => void;
  isLoading?: boolean;
  selectedOption: ConversationSendMessageDropdown;
  setSelectedOption: (val: ConversationSendMessageDropdown) => void;
}
export const MessageInput: React.FC<MessageInputProps> = ({
  channelId,
  conversationId,
  handleSendMsg,
  isLoading,
  selectedOption,
  setSelectedOption,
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

  const [expandedDropdownOptions, setExpandedDropdownOptions] =
    useState<boolean>(false);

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

  const dropDownOptions: Record<ConversationSendMessageDropdown, string> = {
    [ConversationSendMessageDropdown.SEND_TO_CUSTOMER]: 'Send To Customer',
    [ConversationSendMessageDropdown.INTERNAL_NOTES]: 'Internal Notes',
  };

  return (
    <div className="message-input">
      <div className="message-input-icon">
        <Avatar
          id={workspace?.user?.id}
          title={workspace?.user?.firstName || workspace?.spaceName}
          size={32}
        />
      </div>
      <div className="message-input-input">
        <div className="message-input-input-dropdown">
          <span
            className={`message-input-input-dropdown-selected ${
              expandedDropdownOptions ? 'expanded' : ''
            } primary-font-semibold seller-font-size-small`}
            onClick={() => {
              setExpandedDropdownOptions((prev) => !prev);
            }}
          >
            {dropDownOptions[selectedOption]}
            {expandedDropdownOptions ? (
              // <ExpandLess width={16} height={16} />
              <CustomSvg
                svg={SHARED_SVGS.SelectArrowUpComp}
                width={14}
                height={14}
                colors={{
                  fill: '#595959',
                }}
              />
            ) : (
              // <ExpandMore width={16} height={16} />
              <CustomSvg
                svg={SHARED_SVGS.SelectArrowDownComp}
                width={14}
                height={14}
                colors={{
                  fill: '#595959',
                }}
              />
            )}
          </span>
          {expandedDropdownOptions && (
            <>
              <div className="message-input-input-dropdown-container">
                {Object.entries(dropDownOptions).map(([key, value]) => (
                  <span
                    className={`message-input-input-dropdown-container-item ${
                      selectedOption === key ? 'selected' : ''
                    } primary-font-regular seller-font-size-regular`}
                    key={key}
                    onClick={() => {
                      selectedOption !== key &&
                        (() => {
                          setSelectedOption(
                            key as ConversationSendMessageDropdown
                          );
                          setExpandedDropdownOptions(false);
                        })();
                    }}
                  >
                    {value}
                    {selectedOption === key && (
                      <img
                        src={SHARED_SVGS.CheckIconBlue}
                        width={18}
                        alt="selected"
                        className="dropdown-check-icon"
                      />
                    )}
                  </span>
                ))}
              </div>
              <div
                className="message-input-input-dropdown-backdrop"
                onClick={() => {
                  setExpandedDropdownOptions(false);
                }}
              />
            </>
          )}
        </div>
        <textarea
          placeholder={'Add a comment'}
          className={`message-input-input-text-area ${
            selectedOption === ConversationSendMessageDropdown.INTERNAL_NOTES
              ? 'internal-notes'
              : ''
          } primary-font-regular seller-font-size-regular`}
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
            onClick={() =>
              selectedOption === ConversationSendMessageDropdown.INTERNAL_NOTES
                ? sendMessage(true)
                : sendMessage()
            }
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
