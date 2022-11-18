//@ts-nocheck
import React from 'react';
import {
  Text,
  TouchableWithoutFeedback,
  View,
  Platform,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { MessageImage, Time } from 'react-native-gifted-chat';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle, isWeb, NavigationService } from '@zonofi/seller-helpers';
import {
  channelsOperations,
  linkedWorkspacesOperations,
} from '@zonofi/seller-store';

const Bubble = (props) => {
  const renderMessageText = () => {
    if (props.currentMessage.text) {
      const { containerStyle, wrapperStyle, ...messageTextProps } = props;
      if (props.renderMessageText) {
        return props.renderMessageText(messageTextProps);
      }
    }
    return null;
  };

  const renderMessageImage = () => {
    const { containerStyle, wrapperStyle, ...messageImageProps } = props;

    const currentMessage = { ...props.currentMessage };

    if (currentMessage.contentType === 'image') {
      currentMessage.image = 'image';
      if (props.renderMessageImage) {
        return props.renderMessageImage({
          ...messageImageProps,
          currentMessage,
        });
      }

      return <MessageImage {...messageImageProps} />;
    }
    return null;
  };

  const renderDocumentView = () => {
    const { containerStyle, wrapperStyle, ...messageImageProps } = props;

    const currentMessage = { ...props.currentMessage };
    if (currentMessage.contentType === 'document') {
      return props.renderDocumentView({
        ...messageImageProps,
        currentMessage,
      });
    }
  };

  const renderTime = () => {
    if (props.currentMessage.createdAt) {
      const textStyle = styles.timeTextStyle;
      const { containerStyle, wrapperStyle, ...timeProps } = props;
      if (props.renderTime) {
        return props.renderTime(timeProps);
      }
      return <Time {...timeProps} {...textStyle} />;
    }
    return null;
  };

  const renderUsername = () => {
    const { currentMessage } = props;
    let userName = currentMessage.user?.firstName ?? 'Unknown';
    return (
      <View style={{ flexDirection: 'row', marginHorizontal: 10 }}>
        <Text style={[styles.left.username, props.usernameStyle]}>
          {userName}
        </Text>
        <Text style={styles.left.dotStyle}> •</Text>
        <View style={styles.left.timeView}>{renderTime()}</View>
      </View>
    );
  };

  //@ts-ignore
  const renderThreadDetails = () => {
    const { currentMessage } = props;

    if (
      currentMessage?.threadId &&
      currentMessage?.data?.channelType !== 'TH'
    ) {
      //@ts-ignore
      const threadDetails = channelsOperations.getChannelById(
        currentMessage?.threadId
      );
      console.log('Thread details', threadDetails);
      let threadLink = `/admin/threads/chat?threadChannelID=${currentMessage.threadId}`;
      return (
        <View style={{ flexDirection: 'row', marginHorizontal: 10 }}>
          <Text
            onPress={() => NavigationService.navigateToPath(threadLink)}
            style={[
              styles.left.username,
              props.usernameStyle,
              {
                color: '#6ed2ff',
                marginTop: isWeb() ? 9 : 2,

                // color: '#34B7F1',
                textDecorationLine: 'underline',
              },
            ]}
          >
            View Thread
          </Text>
        </View>
      );
    }
  };

  const renderFirmName = () => {
    const { currentMessage } = props;
    let linkedWorkspace;
    let firmName;

    if (currentMessage?.user?.workspaceId) {
      linkedWorkspace =
        //@ts-ignore
        linkedWorkspacesOperations.getLinkedWorkspaceByPrincipalId(
          currentMessage?.user?.workspaceId
        );
      firmName = linkedWorkspace?.spaceName;
    }

    return (
      linkedWorkspace && (
        <View style={{ flexDirection: 'row', marginHorizontal: 10 }}>
          <Text
            style={[
              styles.left.username,
              props.usernameStyle,
              {
                color: '#9295a5',
              },
            ]}
          >
            {firmName}
          </Text>
        </View>
      )
    );
  };
  const renderCustomView = () => {
    if (props.renderCustomView) {
      return props.renderCustomView(props);
    }
    return null;
  };

  const renderWebActions = () => {
    if (props.renderWebActions) {
      return props.renderWebActions(props);
    }
    return null;
  };

  const { currentMessage } = props;
  let profilePic = currentMessage.user?.profilePic ?? '';
  let userName = currentMessage.user?.firstName ?? 'Unknown';
  const isExistingUser =
    currentMessage.user._id !== props.user.id ? true : false;

  return (
    <View
      style={[
        isExistingUser ? styles.left.leftContainerStyle : styles.left.container,
        props.containerStyle,
      ]}
    >
      {renderCustomView()}
      <TouchableOpacity
        onPress={props.onMsgPress}
        style={isExistingUser ? styles.left.dotView : styles.right.dotView}
      >
        {isWeb() ? (
          <View>{renderWebActions()}</View>
        ) : (
          <Icon
            type="material-community"
            name="dots-vertical"
            size={30}
            color="#a1a3b4"
          />
        )}
      </TouchableOpacity>
      <View style={{ flexDirection: 'row', width: '90%' }}>
        <CustomAvatar
          style={[styles.left.imageStyle]}
          userName={userName}
          source={profilePic}
          title={imageTitle(userName, 1)}
        />
        <View
          style={[
            styles.left.line,
            { backgroundColor: !isExistingUser ? '#1ec17f' : '#9395a4' },
          ]}
        />
        <View style={{ justifyContent: 'center' }}>
          <Text style={{ fontSize: 48, color: 'red' }}>{'oisndfisnfkd'}</Text>
          {renderUsername()}
          {renderFirmName()}
          {renderMessageText()}
          {renderThreadDetails()}
          <TouchableWithoutFeedback onPress={props.onImagePress}>
            <View>{renderMessageImage()}</View>
          </TouchableWithoutFeedback>
          <View>{renderDocumentView()}</View>
        </View>
      </View>
    </View>
  );
};

const styles = {
  left: EStyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
      paddingRight: '50rem',
      paddingLeft: Platform.select({
        ios: '15rem',
        android: '15rem',
        web: '25rem',
      }),
      paddingVertical: '10rem',
    },
    leftContainerStyle: {
      flex: 1,
      alignItems: 'flex-start',
      paddingVertical: '10rem',
      paddingRight: '50rem',
      paddingLeft: Platform.select({
        ios: '7rem',
        android: '7rem',
        web: '16rem',
      }),
    },
    imageStyle: {
      width: '40rem',
      height: '40rem',
      borderRadius: '20rem',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: '2rem',
    },
    line: {
      height: '40rem',
      width: '2rem',
      marginLeft: '10rem',
      marginRight: '5rem',
      marginTop: '1rem',
    },
    usernameView: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    username: {
      marginLeft: '-5rem',
      marginTop: Platform.select({
        ios: '-4rem',
        android: '-4rem',
        web: '2rem',
      }),
      fontSize: Platform.select({
        ios: '14rem',
        android: '14rem',
        web: '12rem',
      }),
    },
    dotStyle: {
      color: '#9295a5',
      marginTop: Platform.select({
        ios: '1rem',
        android: '0.5rem',
        //@ts-ignore
        web: 2.5,
      }),
      zIndex: 999,
      fontSize: 10,
      marginRight: '-6rem',
      marginLeft: '2rem',
    },
    timeView: {
      marginTop: Platform.select({
        ios: '1rem',
        android: '-2rem',
        web: '3rem',
      }),
    },
    wrapper: {
      borderRadius: 5,
      backgroundColor: '#f0f0f0',
      marginRight: 60,
      minHeight: 20,
      justifyContent: 'flex-end',
      borderColor: '#e0e0e0',
      borderWidth: 1,
      borderBottomLeftRadius: 0,
    },
    containerToNext: {
      borderBottomLeftRadius: 3,
    },
    containerToPrevious: {
      borderTopLeftRadius: 3,
    },
    bottom: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
    },
    dotView: {
      position: 'absolute',
      top: '15rem',
      right: '5rem',
      zIndex: 999,
    },
  }),
  right: EStyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
    },
    dotView: {
      position: 'absolute',
      top: '15rem',
      right: '-3rem',
    },
    wrapper: {
      borderRadius: 5,
      backgroundColor: '#0084ff',
      marginLeft: 60,
      minHeight: 20,
      justifyContent: 'flex-end',
      // borderColor: '#b6deb1',
      // borderWidth: 1,
      borderBottomRightRadius: 0,
    },
    containerToNext: {
      borderBottomRightRadius: 3,
    },
    containerToPrevious: {
      borderTopRightRadius: 3,
    },
    bottom: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
  }),
  tick: {
    fontSize: 10,
    backgroundColor: 'transparent',
    color: '#fff',
  },
  tickView: {
    flexDirection: 'row',
    marginRight: -5,
  },
  username: {
    top: -3,
    left: 0,
    fontSize: 12,
    backgroundColor: 'transparent',
    color: '#aaa',
  },
  usernameView: {
    flexDirection: 'row',
    marginHorizontal: 10,
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: 12,
    borderTopWidth: 12,
    borderRightColor: 'transparent',
    borderTopColor: '#c9efc4',
    transform: [{ rotate: '90deg' }],
    marginTop: -2,
  },
  receivedTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: 12,
    borderTopWidth: 12,
    borderRightColor: 'transparent',
    borderTopColor: '#ffffff',
    marginTop: -2,
  },
  timeTextStyle: {
    fontSize: 11,
    color: '#212844',
    fontFamily: 'FiraSans-Regular',
  },
};

export default Bubble;
