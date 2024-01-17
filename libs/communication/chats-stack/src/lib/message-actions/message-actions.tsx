import React, { useState } from 'react';
import './message-actions.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  MessageEnvelope,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ForwardMessage } from '../forward-message';
import { usePubNub } from 'pubnub-react';
import { ChannelType } from '@zonofi/shared';

interface MessageActionsProps {
  envelope: MessageEnvelope;
  isOwn: boolean;
  onEditMessage?: () => void;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  envelope,
  isOwn,
  onEditMessage,
}) => {
  const pubnub = usePubNub();
  const { message } = envelope;
  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };
  const onDeleteMessage = () =>
    pubnub.addMessageAction({
      channel: envelope.channel,
      messageTimetoken: envelope.timetoken as string,
      action: { type: 'deleted', value: '.' },
    });

  const channel = useAppSelector(getCurrentChannel);
  const [openForwardModal, setOpenForwardModal] = useState(false);

  const actions: { [key in ChannelType]: JSX.Element } = {
    principal: (
      <div className="pn-msg__actions">
        <COMMS_SVGS.CopyIcon onClick={() => handleCopy(message.text || '')} />
        {/* <COMMS_SVGS.ForwardArrow onClick={() => setOpenForwardModal(true)} /> */}
      </div>
    ),
    customer: (
      <div className="pn-msg__actions">
        {isOwn && <COMMS_SVGS.EditIcon onClick={onEditMessage} />}
        <COMMS_SVGS.CopyIcon onClick={() => handleCopy(message.text || '')} />
        {/* <COMMS_SVGS.ShareIcon /> */}
        <COMMS_SVGS.ForwardArrow onClick={() => setOpenForwardModal(true)} />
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
    ),
    app: null,
  };

  return (
    <>
      {actions[channel?.type]}
      <ForwardMessage
        openModal={openForwardModal}
        onClose={() => setOpenForwardModal(false)}
        envelope={envelope}
      />
    </>
  );
};
