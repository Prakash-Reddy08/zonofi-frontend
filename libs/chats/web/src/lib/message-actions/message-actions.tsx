import React from 'react';
import {
  EMOJI_LIST,
  getValidUnifiedId,
  MessageActionProps,
  useManageReaction,
} from '@zonofi/chats-common';
import { ActionItem } from './action-item';
import './message-actions.scss';
import { colors } from '@zonofi/common';
import { ChatSVGS } from '@zonofi/chats-common';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import { useOuterClick } from '@zonofi/shared';

interface MessageActionsWebProps extends MessageActionProps {
  actionsLoading: boolean;
  emojiPickerShown: boolean;
  setEmojiPickerShown: React.Dispatch<React.SetStateAction<boolean>>;
  msgCardWidth: number;
  footerRef?: React.RefObject<HTMLDivElement | null>;
  loadMoreActionsClicked: boolean;
  setLoadMoreActionsClicked: React.Dispatch<React.SetStateAction<boolean>>;
  pickerContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  pickerContainerWidth: number;
  showGroupMessages?: boolean;
}

export const MessageActions: React.FC<MessageActionsWebProps> = ({
  actions,
  msgCardWidth,
  variant,
  actionsLoading,
  emojiPickerShown,
  setEmojiPickerShown,
  footerRef,
  envelope,
  loadMoreActionsClicked,
  setLoadMoreActionsClicked,
  pickerContainerRef,
  pickerContainerWidth,
  showGroupMessages = false,
}) => {
  const { actionsSection1, actionsSection2 } = actions;
  const handleLoadMoreMenuClicked = () => {
    setEmojiPickerShown(false);
    setLoadMoreActionsClicked((prev) => !prev);
    console.log(pickerContainerWidth);
  };

  const { handleReaction } = useManageReaction(envelope);

  const handleEmojiSelect = async (emojiObjectOrId: any) => {
    try {
      let reaction: string;

      if (typeof emojiObjectOrId === 'string') {
        // If a direct emoji string is passed (from preselected list)
        reaction = getValidUnifiedId(emojiObjectOrId);
      } else {
        // If an emoji object from picker is passed
        reaction = emojiObjectOrId?.unified;
      }

      console.log('Selected emoji:', reaction); // Logs the emoji character itself
      setLoadMoreActionsClicked(false);
      setEmojiPickerShown(false);
      // setMessageReactions(true);

      handleReaction(reaction);
    } catch (e) {
      console.error('Error selecting emoji:', e);
    }
  };

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-actions-reaction')) return;
    setEmojiPickerShown(false);
  });

  const emojiContainerRect =
    pickerContainerRef?.current?.getBoundingClientRect();
  const footerRect = footerRef?.current?.getBoundingClientRect();
  const toDisplayEmojiPickerAtTop =
    (emojiContainerRect?.bottom || 0) + 250 > (footerRect?.top || 0);

  return (
    [...actionsSection1, ...actionsSection2].length > 0 && (
      <>
        <div
          className="message-actions-container"
          style={{
            ...(actionsLoading ? { display: 'flex' } : {}),
            ...(variant === 'sender'
              ? { right: 0 }
              : showGroupMessages
                ? { right: 0 }
                : msgCardWidth < pickerContainerWidth
                  ? { left: '33px' }
                  : { right: 0 }),
          }}
          ref={pickerContainerRef}
        >
          {!showGroupMessages &&
            EMOJI_LIST.map((emojiId) => (
              <div
                key={emojiId}
                className="message-actions-container-reaction"
                onClick={() => {
                  console.log(getValidUnifiedId(emojiId));
                  handleEmojiSelect(emojiId);
                }}
              >
                <Emoji unified={emojiId} size={20} />
              </div>
            ))}
          {!showGroupMessages && (
            <>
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
            </>
          )}
          {actionsSection1.map(({ icon, onPress }) => {
            const Icon = ChatSVGS[icon];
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
            className={
              loadMoreActionsClicked
                ? 'message-actions-actions-clicked'
                : 'message-actions-actions'
            }
            onClick={handleLoadMoreMenuClicked}
          >
            <img src={ChatSVGS.HamburgerMenu} alt="HamburgerMenu" />
          </div>
        </div>
        {/* {emojiPickerShown && ( */}
        <div
          className={
            msgCardWidth < 250
              ? variant === 'sender'
                ? 'emoji-picker-container-small-sender'
                : 'emoji-picker-container-small'
              : 'emoji-picker-container'
          }
          ref={pickerRef}
          style={
            toDisplayEmojiPickerAtTop
              ? variant === 'receiver'
                ? {
                    top: `calc(-1*${280}px)`,
                    left: '33px',
                  }
                : {
                    top: `calc(-1*${280}px)`,
                    right: 0,
                  }
              : {
                  top: 0,
                  ...(variant === 'receiver' ? { left: '33px' } : { right: 0 }),
                }
          }
        >
          <EmojiPicker
            categories={[]}
            width={264}
            height={240}
            open={emojiPickerShown}
            previewConfig={{
              showPreview: false,
            }}
            onEmojiClick={handleEmojiSelect}
            lazyLoadEmojis={true}
            className="font-primary-semibold"
          />
        </div>
        {/* )} */}
        {loadMoreActionsClicked && (
          <div
            className="message-actions"
            style={{
              ...(actionsLoading ? { display: 'flex' } : {}),
              background: colors.white,
              zIndex: 100,
              top: 0,
              ...(variant === 'receiver'
                ? {
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'absolute',
                    right:
                      msgCardWidth - pickerContainerWidth < 0
                        ? !showGroupMessages
                          ? `${msgCardWidth - pickerContainerWidth}px`
                          : '0px'
                        : '0px',
                  }
                : {
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'absolute',
                    right: 0,
                  }),
            }}
          >
            {actionsSection2?.map((action, index) => {
              const { onPress, ...restAction } = action;
              return (
                <ActionItem
                  onPress={() => {
                    onPress?.();
                    setLoadMoreActionsClicked(false);
                  }}
                  key={index}
                  {...restAction}
                />
              );
            })}
          </div>
        )}
      </>
    )
  );
};
