
import React, { useContext } from 'react';
import {
  View,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { isWeb, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';

interface ChatFooterProps {
  replyingFor: any;
  resetReplyingFor: any;
}

export const ChatFooter: React.FC<ChatFooterProps> = ({
  replyingFor,
  resetReplyingFor,
}) => {
  const themeOld = useTheme();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  //@ts-ignore
  const { colors, fonts, fontSize } = themeOld;


  if (!_.isEmpty(replyingFor)) {
    return (
      <View style={styles.primary}>
      <View style={[ {backgroundColor: theme.communication.userChatBubbleBg, flex: 0.98}, styles.footerContainer]}>
        <View style={styles.footerContainer1}>
          <Icon
            type="material"
            name="reply"
            size={25}
            color="#9295a5"
            style={styles.replyIcon}
          />
          <View
            style={{
              flexDirection: 'column',
              paddingRight:
                replyingFor.contentType === 'image' ||
                replyingFor.contentType === 'document'
                  ? 50
                  : 25,
              flex: 0.9,
            }}
          >
            <Text
              numberOfLines={1}
              style={[
                //@ts-ignore
                fonts.semiBold,
                fontSize.p1,
                styles.footerText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {replyingFor?.user?.firstName ?? replyingFor?.user?.fName}
            </Text>
            <Text
              numberOfLines={1}
              style={[
                //@ts-ignore
                fonts.semiBold,
                fontSize.p1,
                styles.footerText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {replyingFor.user?.firstName}
            </Text>
            {replyingFor.contentType !== 'image' &&
              replyingFor.contentType !== 'document' &&
              replyingFor.text.length === 0 && (
                <Text style={styles.repliedForText} numberOfLines={2}>
                  <Icon
                    type="entypo"
                    style={{ color: '#3683c1' }}
                    name="location-pin"
                  />
                </Text> 
              )}
            <Text
              numberOfLines={2}
              style={[
                fonts.regular,
                fontSize.p1,
                styles.footerText,
                {
                  color: theme.text.primary,
                  marginTop: !isWeb() ? -5 : 0,
                  marginBottom: 10,
                  maxWidth: '98%',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {replyingFor.contentType === 'image'
                ? replyingFor.text.length > 0
                  ? replyingFor.text
                  : 'Photo'
                : replyingFor.contentType === 'document'
                ? 'Attachment'
                : replyingFor.text}
            </Text>
          </View>
          {replyingFor.contentType === 'image' && (
            <View style={{ position: 'absolute', right: 0 }}>
              <Image
                style={styles.replyImage}
                source={{ uri: replyingFor.contentUrl }}
              />
            </View>
          )}
          <View
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => resetReplyingFor()}
            >
              <Icon
                type="antdesign"
                name="closecircleo"
                size={24}
                color="#9295a5"
                // style={styles.closeIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      </View>
      
    );
  }
  return <View />;
};

const styles = StyleSheet.create({
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    display: 'flex',
   
  },

  iconStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '22rem',
  },
  footerContainer: {
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 5,
    paddingTop: Platform.select({
      web: 10,
    }),
    marginRight: Platform.select({
      android: 7,
    }),
    marginLeft: Platform.select({
      android: 52,
      web: 60,
    }),
    marginTop: 15,
    // backgroundColor: 'cyan',
    // marginTop: -10,
    bottom: 34,
    zIndex: 999,
    
  },

  footerContainer1: {
    flexDirection: 'row',
    borderBottomWidth: 0,
    borderColor: '#292933',
    marginHorizontal: 10,
    marginBottom: Platform.select({
      android: 25,
      web: 10,
    }),
  },

  replyIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Platform.select({
      android: 15,
      web: 5,
    }),
  },

  footerText: {
    // color: 'gray',
    paddingLeft: 10,
    paddingRight: 15,
    flexWrap: 'wrap',
    paddingTop: 5,
  },

  replyImage: {
    height: 60,
    width: 60,
  },

  repliedForText: {
    color: '#000',
    paddingLeft: 3,
  },
});
