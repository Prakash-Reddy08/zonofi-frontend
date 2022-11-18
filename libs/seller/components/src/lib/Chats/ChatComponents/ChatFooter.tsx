import React, { useState } from 'react';
import { View, Image, Platform, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';
import _ from 'lodash';

const ChatFooter = (props) => {
  const { replyingFor, resetReplyingFor } = props;
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  console.log('replyingFor', replyingFor);
  if (!_.isEmpty(replyingFor)) {
    return (
      <View style={styles.footerContainer}>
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
                  color: 'red',
                },
              ]}
            >
              {replyingFor.user?.firstName}
            </Text>
            <Text
              numberOfLines={1}
              style={[
                //@ts-ignore
                fonts.semiBold,
                fontSize.p1,
                styles.footerText,
                {
                  color: '#fff',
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
                  color: '#9295a5',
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
                style={styles.closeIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
  return <View style={styles.footerInputStyle} />;
};

const styles = EStyleSheet.create({
  footerContainer: {
    backgroundColor: '#34353e',
    borderTopLeftRadius: '25rem',
    borderTopRightRadius: '25rem',
    padding: 5,
    paddingTop: Platform.select({
      web: '10rem',
    }),
    marginRight: Platform.select({
      android: '7rem',
      //web: 18,
    }),
    marginLeft: Platform.select({
      android: '52rem',
      web: '60rem',
    }),
    marginTop: '15rem',
  },

  footerContainer1: {
    flexDirection: 'row',
    borderBottomWidth: '1.5rem',
    borderColor: '#292933',
    marginHorizontal: '10rem',
    marginBottom: Platform.select({
      android: '25rem',
      web: '10rem',
    }),
  },

  replyIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Platform.select({
      android: '15rem',
      web: '5rem',
    }),
  },

  footerText: {
    color: 'gray',
    paddingLeft: 10,
    paddingRight: 15,
    flexWrap: 'wrap',
    paddingTop: 5,
    // fontSize: 14,
    // fontFamily: 'FiraSans-Regular',
  },

  replyImage: {
    height: 60,
    width: 60,
  },

  repliedForText: {
    color: '#000',
    paddingLeft: '3rem',
    // paddingTop: 5,
    // fontSize: 14,
    // fontFamily: 'FiraSans-Regular',
  },
});

export default ChatFooter;
