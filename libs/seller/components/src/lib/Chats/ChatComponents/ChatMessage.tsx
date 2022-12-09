/* eslint-disable no-debugger */
import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Message, utils, Time } from 'react-native-gifted-chat';
import { RenderSystemMessage } from './RenderSystemMessage';
import { useTheme } from 'react-native-paper';
import moment from 'moment';
import WebActions from '../ChatActions/WebAction';

import RenderReply from '../ChatActions/RenderReply';
import Day from './Day';
import CustomBubble from './CustomBubble';
import MessageText from './CustomMessageText';
import ProgressiveDocument from '../../ProgressiveDocuments';
import RenderImageBubble from './RenderImageBubble';
import { isWeb } from '@zonofi/seller-helpers';
import EStyleSheet from 'react-native-extended-stylesheet';

const ChatMessage = (props) => {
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
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  const isExistingUser = currentMessage.user.id === user.id ? true : false;
  let marginVal = utils.isSameUser(currentMessage, nextMessage) ? 4 : 6;

  const renderDay = (props) => {
    const { currentMessage } = props;
    if (currentMessage.createdAt) {
      return (
        <Day
          {...props}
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
    console.log('cm in webaction', currentMessage);
    return (
      <WebActions
        handleSelectedMessages={() => {
          handleSelectedMessage(currentMessage);
        }}
        currentMessage={currentMessage}
        onDeleteMessage={() => onDeleteMessage(currentMessage)}
        onForwardMessage={() => onForwardMessage(currentMessage)}
        handleReply={() => {
          handleReply(currentMessage);
        }}
        renderReply={renderReply}
        user={user}
      />
    );
  };

  const renderCustomView = (props) => {
    return <RenderReply {...props} user={user} />;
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

    console.log(props.currentMessage)
    debugger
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
          handleSelectedMessage(props.currentMessage);
          setIsModalVisible(true);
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
      ) : null}
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({});
export default ChatMessage;
