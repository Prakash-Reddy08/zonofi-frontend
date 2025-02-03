import React, { useState } from 'react';
import { MessageActionProps } from '@zonofi/chats-common';
import { ActionItem } from './action-item';
import './message-actions.scss';
import { colors } from '@zonofi/common';
import { ChatSVGS } from '@zonofi/chats-common';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import { useOuterClick } from '../helpers';
import {
  getCurrentChannelId,
  getWaConfigId,
  useAddMessageReactionMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface MessageActionsWebProps extends MessageActionProps {
  actionsLoading: boolean;
  emojiPickerShown: boolean;
  setEmojiPickerShown: React.Dispatch<React.SetStateAction<boolean>>;
  channelId: string;
  msgId: string;
  messageTimetoken: string;
  setMessageReactions: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MessageActions: React.FC<MessageActionsWebProps> = ({
  actions,
  posX,
  variant,
  actionsLoading,
  emojiPickerShown,
  setEmojiPickerShown,
  channelId,
  msgId,
  messageTimetoken,
  setMessageReactions
}) => {
  const [addMessageReactionApi, addMessageReactionApiResponse] =
    useAddMessageReactionMutation();
  const channel = useAppSelector(getCurrentChannelId);
  const waConfigId = useAppSelector(getWaConfigId);
  console.log(actions);
  const [loadMoreActionsClicked, setLoadMoreActionsClicked] =
    useState<boolean>(false);
  // const [emojiPickerShown, setEmojiPickerShown] = useState<boolean>(false);
  const handleLoadMoreMenuClicked = () => {
    setEmojiPickerShown(false);
    setLoadMoreActionsClicked((prev) => !prev);
  };

  const handleReactionSelect = async (emojiObject) => {
    try {
      console.log(emojiObject); // Logs the full emoji object
      console.log('Selected emoji:', emojiObject.emoji); // Logs the emoji character itself
      const reaction = emojiObject.emoji;
      setLoadMoreActionsClicked(false);
      setEmojiPickerShown(false);
      setMessageReactions(true)

      await addMessageReactionApi({
        channel: channelId,
        messageTimetoken: messageTimetoken,
        type: 'reaction',
        value: reaction,
        messageId: msgId,
        waConfigId: waConfigId,
      });
    } catch (e) {
      console.error('Error selecting emoji:', e);
    } 
  };

  const selectedEmojis = ['1f44d', '2764-fe0f', '1f602', '1f632'];

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-actions-reaction')) return;
    setEmojiPickerShown(false);
  });

  console.log(emojiPickerShown);

  return (
    actions.length > 0 && (
      <>
        <div
          className="message-actions-container"
          style={{
            ...(actionsLoading ? { display: 'flex' } : {}),
            ...(variant === 'sender' ? { right: 0 } : { right: 0 }),
          }}
        >
          {selectedEmojis.map((emojiId) => (
            <div
              className="message-actions-container-reaction"
              onClick={handleReactionSelect}
            >
              <Emoji unified={emojiId} size={20} />
            </div>
          ))}
          <div
            className={
              !emojiPickerShown
                ? `message-actions-reaction`
                : `message-actions-selected`
            }
            onClick={(e) => {
              e.stopPropagation(); // Prevent click from bubbling to the document
              setTimeout(() => setEmojiPickerShown(true), 0);
            }}
          >
            <img
              src={
                !emojiPickerShown
                  ? ChatSVGS.ExpandEmojies
                  : ChatSVGS.ExpandEmojiesSelected
              }
              alt="expandEmojies"
            />
          </div>
          <div className="message-actions-separator" />
          {actions.map(({ icon, onPress, title }) => {
            let Icon = null;
            if (['reply', 'forward'].includes(title?.toLocaleLowerCase())) {
              Icon = ChatSVGS[icon];
            }

            return Icon ? (
              <div
                key={icon}
                className="message-actions-actions"
                onClick={onPress}
              >
                <Icon width={20} height={20} />
              </div>
            ) : null;
          })}
          <div
            className="message-actions-actions"
            onClick={handleLoadMoreMenuClicked}
          >
            <img src={ChatSVGS.HamburgerMenu} alt="HamburgerMenu" />
          </div>
        </div>
        {/* {emojiPickerShown && ( */}
        <div className="emoji-picker-container" ref={pickerRef}>
          <EmojiPicker
            categories={[]}
            width={264}
            height={240}
            open={emojiPickerShown}
            previewConfig={{
              showPreview: false,
            }}
            onEmojiClick={handleReactionSelect}
            lazyLoadEmojis={true}
            className="font-primary-semibold"
          />
        </div>
        {/* )} */}
        {loadMoreActionsClicked && (
          <div
            className="message-actions"
            style={{
              ...(actionsLoading
                ? { display: 'flex', bottom: `calc(-1 * ${posX})` }
                : {}),
              background: colors.white,
              ...(variant === 'sender' ? { right: 0 } : { left: 0 }),
            }}
          >
            {actions?.map(
              (action, index) =>
                ['Copy', 'Message Info'].includes(action?.title) && (
                  <ActionItem key={index} {...action} />
                )
            )}
          </div>
        )}
      </>
    )
  );
};
