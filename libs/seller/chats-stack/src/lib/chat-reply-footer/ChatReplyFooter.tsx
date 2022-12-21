import { MessageModel } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ChatReplyFooterProps {
  replyingFor: MessageModel;
  resetReplyingFor: () => void;
}

export const ChatReplyFooter: React.FC<ChatReplyFooterProps> = ({
  replyingFor,
  resetReplyingFor,
}) => {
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
                // fonts.semiBold,
                // fontSize.p1,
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
                // fonts.semiBold,
                // fontSize.p1,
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
                // fonts.regular,
                // fontSize.p1,
                styles.footerText,
                {
                  color: '#9295a5',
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
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
  return <View />;
};

const styles = StyleSheet.create({
  footerContainer: {
    backgroundColor: '#34353e',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 5,
    paddingTop: 10,
    marginRight: 7,
    marginLeft: 52,
    marginTop: 15,
  },
  footerContainer1: {
    flexDirection: 'row',
    borderBottomWidth: 1.5,
    borderColor: '#292933',
    marginHorizontal: 10,
    marginBottom: 25,
  },
  replyIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  footerText: {
    color: 'gray',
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
