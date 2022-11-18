import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  MessageModel,
  VerifyOTPResponse as User,
} from '@zonofi/seller-rtk-store';
import {
  Day,
  DayProps,
  IMessage,
  Message,
  MessageProps,
} from 'react-native-gifted-chat';
import moment from 'moment';
import { ReplyMessageDetails } from '../reply-message-details/ReplyMessageDetails';
/* eslint-disable-next-line */
export interface ChatMessageProps {
  giftedChatProps: MessageProps<MessageModel>;
  user: User;
  handleSelectedMessage: (message: MessageModel) => void;
  onDeleteMessage: (message: MessageModel) => void;
  onForwardMessage: (message: MessageModel) => void;
  onModal: (status: boolean) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  giftedChatProps,
  user,
  handleSelectedMessage,
  onDeleteMessage,
  onForwardMessage,
  onModal,
}) => {
  const { currentMessage, nextMessage } = giftedChatProps;
  const {
    // user,
    // handleSelectedMessage,
    handleReply,
    modeType,
    onShowPreviewImage,
    channelItem,
    selectedMessage,
    setIsHovered,

    // onDeleteMessage,
    // onForwardMessage,
    // setIsModalVisible,
    setPreviewImages,
    isHovered,
    selectedMsgId,
    renderReply,
  } = props;
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  const isExistingUser = currentMessage.user.id === user.id ? true : false;
  // let marginVal = utils.isSameUser(currentMessage, nextMessage) ? 4 : 6;

  const renderDay = ({
    currentMessage,
    ...componentProps
  }: DayProps<IMessage>) => {
    if (currentMessage.createdAt) {
      return (
        <Day
          {...componentProps}
          dateFormat={
            moment().isSame(currentMessage.createdAt, 'day')
              ? 'today'
              : 'MMMM D[,] YYYY'
          }
          //@ts-ignore
          textStyle={[fonts.semiBold]}
        />
      );
    }
    return null;
  };

  // const renderWebActions = (props) => {
  //   const { currentMessage } = props;
  //   console.log('cm in webaction', currentMessage);
  //   return (
  //     <WebActions
  //       handleSelectedMessages={() => {
  //         handleSelectedMessage(currentMessage);
  //       }}
  //       currentMessage={currentMessage}
  //       onDeleteMessage={() => onDeleteMessage(currentMessage)}
  //       onForwardMessage={() => onForwardMessage(currentMessage)}
  //       handleReply={() => {
  //         console.log('cm in webaction current', currentMessage);
  //         handleReply(currentMessage);
  //       }}
  //       renderReply={renderReply}
  //       user={user}
  //     />
  //   );
  // };

  const renderCustomView = ({ currentMessage }: MessageProps<MessageModel>) => {
    return <ReplyMessageDetails currentMessage={currentMessage} user={user} />;
  };

  const renderDocumentView = (props) => {
    return <ProgressiveDocument {...props} user={user} />;
  };

  const renderMessageImage = (props) => {
    return <RenderImageBubble {...props} user={user} />;
  };

  const renderMessageText = (props) => {
    let textFontSize = isWeb() ? fontSize.p1 : fontSize.p2;
    return (
      <MessageText
        {...props}
        textStyle={[
          textFontSize,
          fonts.regular,
          {
            //@ts-ignore
            color: colors.white,
            lineHeight: 20,
          },
        ]}
      />
    );
  };

  const renderTime = (props) => {
    if (props.currentMessage.createdAt) {
      return (
        <Time
          {...props}
          timeTextStyle={{
            left: styles.time,
            right: styles.time,
          }}
        />
      );
    }
    return null;
  };

  const renderBubble = (props) => {
    return (
      <CustomBubble
        {...props}
        user={user}
        renderMessageText={renderMessageText}
        renderMessageImage={renderMessageImage}
        renderDocumentView={renderDocumentView}
        onMsgPress={() => {
          handleSelectedMessage(currentMessage);
          onModal(true);
        }}
        onImagePress={() => {
          setPreviewImages(props.currentMessage.data.items);
          onShowPreviewImage(true);
        }}
        renderTime={renderTime}
        //@ts-ignore
        usernameStyle={[fonts.semiBold, { color: colors.white }]}
      />
    );
  };

  return (
    <TouchableOpacity activeOpacity={1} style={{ flex: 1 }}>
      <Message
        key={1}
        {...giftedChatProps}
        renderCustomView={renderCustomView}
        renderBubble={renderBubble}
        // renderWebActions={renderWebActions}
        renderDay={renderDay}
        renderSystemMessage={() => {
          return (
            <RenderSystemMessage
              currentMessage={currentMessage}
              modeType={modeType}
            />
          );
        }}
      />

      {/* {isHovered && selectedMsgId === currentMessage._id ? (
        <WebActions
          isExistingUser={isExistingUser}
          currentMessage={currentMessage}
          channelItem={channelItem}
          onDeleteMessage={onDeleteMessage}
          handleReply={() => {
            setIsHovered(false);
            handleReply(selectedMessage);
          }}
          onClosePopover={() => setIsHovered(false)}
          renderReply={renderReply}
          user={user}
        />
      ) : null} */}
    </TouchableOpacity>
  );
};
