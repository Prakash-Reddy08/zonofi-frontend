import React from 'react';
import './message-actions.scss';
import { COMMS_SVGS, MessagePayload } from '@zonofi/communication-components';
import {
  getCurrentChannel,
  getCurrentChannelId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface MessageActionsProps {
  message: MessagePayload;
  isOwn: boolean;
  onDeleteMessage?: () => void;
  onEditMessage?: () => void;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  message,
  isOwn,
  onDeleteMessage,
  onEditMessage,
}) => {
  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };
  const channelId = useAppSelector(getCurrentChannelId);
  const channel = useAppSelector(() => getCurrentChannel(channelId));

  switch (channel?.type) {
    case 'principal':
      return (
        <div className="pn-msg__actions">
          <COMMS_SVGS.CopyIcon onClick={() => handleCopy(message.text || '')} />
        </div>
      );
    case 'customer':
      return (
        <div className="pn-msg__actions">
          {isOwn && <COMMS_SVGS.EditIcon onClick={onEditMessage} />}
          <COMMS_SVGS.CopyIcon onClick={() => handleCopy(message.text || '')} />
          {/* <COMMS_SVGS.ShareIcon />
          <COMMS_SVGS.ReplyArrow /> */}
          <COMMS_SVGS.DeleteIcon onClick={onDeleteMessage} />
          {/* {reactionsPicker && message?.type !== 'welcome' ? (
            <div
              className="pn-msg__reactions-toggle"
              title="Add a reaction"
              onClick={(e) => {
                emojiPickerShown && reactingToMessage === envelope.timetoken
                  ? setEmojiPickerShown(false)
                  : handleOpenReactions(e, envelope.timetoken);
              }}
            >
              <COMMS_SVGS.EmojiIcon />
            </div>
          ) : null} */}
        </div>
      );

    default:
      return null;
  }
};
