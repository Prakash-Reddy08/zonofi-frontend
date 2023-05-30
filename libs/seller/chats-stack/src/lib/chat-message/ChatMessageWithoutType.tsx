import React, { useState, useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Message, utils, Time } from 'react-native-gifted-chat';
import {
  RenderSystemMessage,
  Day,
  ReplyMessageDetails,
  WebAction,
  Bubble,
  MessageText,
  ProgressiveDocuments,
  RenderImageBubble,
} from '../../lib';
import { useTheme } from 'react-native-paper';
import moment from 'moment';
import { isWeb, ThemeContext } from '@zonofi/shared';

export const ChatMessage = (props) => {
  const {
    currentMessage,
    nextMessage,
    user,
    handleSelectedMessage,
    handleReply,
    modeType,
    onShowPreviewImage,
    channelItem,
    selectedMessage,
    setIsHovered,
    onDeleteMessage,
    onForwardMessage,
    setIsModalVisible,
    setPreviewImages,
    isHovered,
    selectedMsgId,
    renderReply,
  } = props;
  const themeOld = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = themeOld;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const isExistingUser = currentMessage.user.id === user.id ? true : false;

  const renderDay = (props) => {
    if (props.currentMessage.cAt) {
      const temp = props.currentMessage;
      const newKeys = { cAt: 'createdAt' };
      const newObj = renameKeys(temp, newKeys);
      const tempProps = { ...props, currentMessage: newObj };
      return (
        <Day
          {...tempProps}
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

  const renderWebActions = (props) => {
    const { currentMessage } = props;
    console.log('cm in webaction 1234PP', currentMessage);
    return (
      <View>
        <WebAction
          handleSelectedMessages={() => {
            handleSelectedMessage(currentMessage);
          }}
          currentMessage={currentMessage}
          onDeleteMessage={() => onDeleteMessage(currentMessage)}
          onForwardMessage={() => onForwardMessage(currentMessage)}
          handleReply={() => {
            console.log('cm in webaction current', currentMessage);
            handleReply(currentMessage);
          }}
          renderReply={renderReply}
          user={user}
        />
      </View>
    );
  };

  const renderCustomView = (props) => {
    return <ReplyMessageDetails {...props} user={user} />;
  };

  const renderDocumentView = (props) => {
    return (
      <ProgressiveDocuments {...props} user={user} channelItem={channelItem} />
    );
  };

  const renderMessageImage = (props) => {
    return <RenderImageBubble {...props} user={user} />;
  };

  const renderMessageText = (props) => {
    const textFontSize = isWeb() ? fontSize.p1 : fontSize.p2;
    return (
      <MessageText
        {...props}
        textStyle={[
          textFontSize,
          fonts.regular,
          {
            //@ts-ignore
            color: theme.text.primary,
            lineHeight: 20,
          },
        ]}
      />
    );
  };

  function renameKeys(obj, newKeys) {
    const keyValues = Object.keys(obj).map((key) => {
      const newKey = newKeys[key] || key;
      return { [newKey]: obj[key] };
    });
    return Object.assign({}, ...keyValues);
  }

  const renderTime = (props) => {
    if (props.currentMessage.cAt) {
      const temp = props.currentMessage;
      const newKeys = { cAt: 'createdAt' };
      const newObj = renameKeys(temp, newKeys);
      const tempProps = { ...props, currentMessage: newObj };
      return <Time {...tempProps} />;
    }
    return null;
  };

  const renderBubble = (props) => {
    return (
      <Bubble
        {...props}
        user={user}
        renderMessageText={renderMessageText}
        renderMessageImage={renderMessageImage}
        renderDocumentView={renderDocumentView}
        onMsgPress={() => {
          handleSelectedMessage(props.currentMessage);
          setIsModalVisible(true);
        }}
        onImagePress={() => {
          setPreviewImages({
            ids: props.currentMessage?.media?.map((x) => x?._id),
            messageId: props.currentMessage?._id,
          });
          onShowPreviewImage(true);
        }}
        renderTime={renderTime}
        //@ts-ignore
        usernameStyle={[fonts.semiBold, { color: theme.text.primary }]}
      />
    );
  };

  return (
    <TouchableOpacity activeOpacity={1} style={{ flex: 1 }}>
      <Message
        {...props}
        renderCustomView={renderCustomView}
        renderBubble={renderBubble}
        renderWebActions={renderWebActions}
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

      {isHovered && selectedMsgId === currentMessage._id ? (
        <WebAction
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
      ) : null}
    </TouchableOpacity>
  );
};
