import React, { useMemo, useRef, useState } from 'react';
import {
  MessageActionProps,
  useReactionManagement,
} from '@zonofi/chats-common';
import { ActionItem } from './action-item';
import './message-actions.scss';
import { colors, MessageEnvelope } from '@zonofi/common';
import { ChatSVGS } from '@zonofi/chats-common';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import { useOuterClick } from '../helpers';
import {
  getCurrentChannelId,
  getWaConfigId,
  getWorkspaceId,
  useAddMessageReactionMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useMessageReactions } from '../messages-reactions/message-reactions';

interface MessageActionsWebProps extends MessageActionProps {
  actionsLoading: boolean;
  emojiPickerShown: boolean;
  setEmojiPickerShown: React.Dispatch<React.SetStateAction<boolean>>;
  channelId: string;
  msgId: string;
  messageTimetoken: string;
  msgCardWidth: number;
  // setMessageReactions: React.Dispatch<React.SetStateAction<boolean>>;
  footerRef?: React.RefObject<HTMLDivElement | null>;
  envelope: MessageEnvelope;
  loadMoreActionsClicked: boolean;
  setLoadMoreActionsClicked: React.Dispatch<React.SetStateAction<boolean>>;
  pickerContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  pickerContainerWidth: number;
  showGroupMessages?: boolean;
}

export const MessageActions: React.FC<MessageActionsWebProps> = ({
  actions,
  posX,
  msgCardWidth,
  variant,
  actionsLoading,
  emojiPickerShown,
  setEmojiPickerShown,
  channelId,
  msgId,
  messageTimetoken,
  // setMessageReactions,
  footerRef,
  envelope,
  loadMoreActionsClicked,
  setLoadMoreActionsClicked,
  pickerContainerRef,
  pickerContainerWidth,
  showGroupMessages = false,
}) => {
  const [addMessageReactionApi, addMessageReactionApiResponse] =
    useAddMessageReactionMutation();
  const channel = useAppSelector(getCurrentChannelId);
  const workspaceId = useAppSelector(getWorkspaceId);
  const waConfigId = useAppSelector(getWaConfigId);
  // const [loadMoreActionsClicked, setLoadMoreActionsClicked] =
  //   useState<boolean>(false);
  // const [emojiPickerShown, setEmojiPickerShown] = useState<boolean>(false);
  const handleLoadMoreMenuClicked = () => {
    setEmojiPickerShown(false);
    setLoadMoreActionsClicked((prev) => !prev);
    console.log(pickerContainerWidth);
  };

  const { getValidUnifiedId } = useMessageReactions();
  const { processReactionUpdate, updateReactionToken } =
    useReactionManagement(envelope);

  // const getEmojiCount = useMemo(() => {
  //   if (msgCardWidth < 150 && variant === 'receiver') return 1;
  //   if (msgCardWidth >= 150 && msgCardWidth <= 200 && variant === 'receiver')
  //     return 2;
  //   if (msgCardWidth >= 200 && msgCardWidth <= 275 && variant === 'receiver')
  //     return 3;
  //   return 4;
  // }, [msgCardWidth]);

  const handleReactionSelect = async (emojiObjectOrId: any) => {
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

      // for sending the same reaction's last updated actionToken
      const lastActionToken = processReactionUpdate(reaction);

      console.log('waConfigId : ', waConfigId);
      await addMessageReactionApi({
        body: {
          channel: channelId,
          messageTimetoken: messageTimetoken,
          type: 'reaction',
          value: reaction,
          messageId: msgId,
          waConfigId: waConfigId,
          actionTimeTokenForLastAction: lastActionToken,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
      // Only update token history if the API call was successful
      if (addMessageReactionApiResponse.isSuccess && lastActionToken) {
        updateReactionToken(reaction, lastActionToken);
      }
    } catch (e) {
      console.error('Error selecting emoji:', e);
    }
  };

  const selectedEmojis = ['1f44d', '2764-fe0f', '1f602', '1f632'];

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-actions-reaction')) return;
    setEmojiPickerShown(false);
  });

  // const pickerContainerRef = useRef<HTMLDivElement | null>(null);

  const emojiContainerRect =
    pickerContainerRef?.current?.getBoundingClientRect();
  const footerRect = footerRef?.current?.getBoundingClientRect();
  const toDisplayEmojiPickerAtTop =
    (emojiContainerRect?.bottom || 0) + 250 > (footerRect?.top || 0);

  // const pickerContainerWidth = pickerContainerRef?.current?.clientWidth || ;
  // console.log('footerRect', footerRect?.top);
  // console.log('pickerRect', emojiContainerRect?.bottom);

  // console.log(emojiPickerShown);

  return (
    actions.length > 0 && (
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
              : { right: 0 })
          }}
          ref={pickerContainerRef}
        >
          {!showGroupMessages &&
            selectedEmojis.map((emojiId) => (
              <div
                key={emojiId}
                className="message-actions-container-reaction"
                onClick={() => {
                  console.log(getValidUnifiedId(emojiId));
                  handleReactionSelect(emojiId);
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
            {actions?.map(
              (action, index) =>
                ['Copy', 'Message Info', 'Modify Tags'].includes(
                  action?.title
                ) && <ActionItem key={index} {...action} />
            )}
          </div>
        )}
      </>
    )
  );
};
