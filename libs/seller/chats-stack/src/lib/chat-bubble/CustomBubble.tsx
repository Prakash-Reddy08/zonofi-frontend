import React, { useContext } from 'react';
import {
  Text,
  TouchableWithoutFeedback,
  View,
  Platform,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { MessageImage, Time } from 'react-native-gifted-chat';
import { CustomAvatar } from '../../lib';
import {
  getLinkedWorkspaceByPrincipalId,
  MessageContentType,
} from '@zonofi/seller-rtk-store';
import { isWeb, imageTitle, ThemeContext } from '@zonofi/shared';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export const Bubble = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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

    if (currentMessage.type === MessageContentType.IMAGE) {
      if (props.renderMessageImage) {
        return props.renderMessageImage({
          ...messageImageProps,
          currentMessage,
        });
      }

      //TEST TO-DO
      // return <MessageImage {...messageImageProps} />;
    }
    return null;
  };

  const renderDocumentView = () => {
    const { containerStyle, wrapperStyle, ...messageImageProps } = props;

    const currentMessage = { ...props.currentMessage };
    if (currentMessage.type === MessageContentType.DOCUMENT) {
      return props.renderDocumentView({
        ...messageImageProps,
        currentMessage,
      });
    }
  };

  const renderTime = () => {
    if (props.currentMessage.cAt) {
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
    const userName = currentMessage.user?.fName ?? 'Unknown';
    return (
      <View style={{   flexDirection: 'row', marginHorizontal: 10 }}>
        <Text style={[styles.left.username, props.usernameStyle, {color: theme.text.primary}]}>
          {userName}
          <Text style={styles.left.dotStyle}>{`    •`}</Text>
        </Text>
        <Text  style={[styles.left.time ]}>
        {renderTime()}

        </Text>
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
      const threadLink = `/admin/threads/chat?threadChannelID=${currentMessage.threadId}`;
      return (
        <View style={{ flexDirection: 'row', marginHorizontal: 10 }}>
          <Text
            //TO-DO
            // onPress={() => NavigationService.navigateToPath(threadLink)}
            style={[
              styles.left.username,
              props.usernameStyle,
              {
                color: '#6ed2ff',
                marginTop: isWeb() ? 9 : 2,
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
      linkedWorkspace = getLinkedWorkspaceByPrincipalId(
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
  const profilePic = currentMessage.user?.profilePic ?? '';
  const userName = currentMessage.user?.fName ?? 'Unknown';
  const isExistingUser = currentMessage.sId === props.user.id;

  return (
    <View
      style={[
        styles.left.container,
        props.containerStyle,
        { flexDirection: 'row' },
      ]}
    >
      {renderCustomView()}
      <View style={{ flexDirection: 'row',width:"99%"}}>
        <CustomAvatar
          style={[styles.left.imageStyle]}
          userName={userName}
          source={profilePic}
          title={imageTitle(userName, 1)}
        />
        {/* <View
          style={[
            styles.left.line,
            { backgroundColor: isExistingUser ? '#1ec17f' : '#9395a4' },
          ]}
        /> */}
        <View style={{ justifyContent: 'center', maxWidth: '32vw', marginLeft: 12, backgroundColor: isExistingUser ? theme.communication.myChatBubbleBg : theme.communication.userChatBubbleBg  }}>
          {renderUsername()}
          {/* {renderFirmName()} */}
          {renderMessageText()}
          {renderThreadDetails()}
          <TouchableWithoutFeedback onPress={props.onImagePress}>
            <View>{renderMessageImage()}</View>
          </TouchableWithoutFeedback>
          <View>{renderDocumentView()}</View>
        </View>
      </View>
      <TouchableOpacity onPress={props.onMsgPress} style={styles.right.dotView}>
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
    </View>
  );
};

const styles = {
  left: StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
      paddingRight: 50,
      paddingLeft: Platform.select({
        ios: 15,
        android: 15,
        web: 25,
      }),
      paddingVertical: 10,
    },
    leftContainerStyle: {
      flex: 1,
      alignItems: 'flex-start',
      paddingVertical: 10,
      paddingRight: 50,
      paddingLeft: Platform.select({
        ios: 7,
        android: 7,
        web: 16,
      }),
    },
    imageStyle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
    line: {
      height: 40,
      width: 2,
      marginLeft: 10,
      marginRight: 5,
      marginTop: 1,
    },
    usernameView: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    username: {
      display: 'flex',
      marginLeft: -5,
      marginTop: Platform.select({
        ios: -4,
        android: -4,
        web: 2,
      }),
      fontSize: Platform.select({
        ios: 14,
        android: 14,
        web: 12,
      }),
    },
    time: {
      display: 'flex',
      marginLeft: 2,
      marginTop: Platform.select({
        ios: -4,
        android: -4,
        web: 2,
      }),
      fontSize: Platform.select({
        ios: 14,
        android: 14,
        web: 12,
      }),
    },
    dotStyle: {
      color: '#9295a5',
      marginTop: Platform.select({
        ios: 1,
        android: 0.5,
        //@ts-ignore
        web: 2.5,
      }),
      zIndex: 999,
      fontSize: 10,
      marginRight: -6,
      marginLeft: 2,
    },
    timeView: {
      marginTop: Platform.select({
        ios: 1,
        android: -2,
        web: 3,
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
     
      // top: 150,
      // right:s 5,
      zIndex: 999,
    },
  }),
  right: EStyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
    },
    dotView: {
      justifyContent: 'flex-end',
      alignSelf: 'flex-start',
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
