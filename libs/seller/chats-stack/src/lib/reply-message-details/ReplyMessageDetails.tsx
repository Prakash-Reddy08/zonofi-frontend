import React from 'react';
import {
  getMessageById,
  MessageModel,
  VerifyOTPResponse as User,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
/* eslint-disable-next-line */
export interface ReplyMessageDetailsProps {
  currentMessage: MessageModel;
  user: User;
}

export const ReplyMessageDetails: React.FC<ReplyMessageDetailsProps> = ({
  currentMessage,
  user,
}) => {
  if (currentMessage.repliedFor || currentMessage.rFor) {
    const tempMsg = getMessageById(
      currentMessage.repliedFor || currentMessage.rFor
    );
    const contentType = tempMsg?.contentType ?? tempMsg?.cntType;
    if (!_.isEmpty(tempMsg)) {
      return (
        <TouchableOpacity activeOpacity={0.7} style={styles.rplyContainer}>
          <View style={[styles.borderRadiusRightTopBottom]}>
            <View style={styles.repliedForContainer}>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  paddingRight: contentType === 'image' ? 10 : 0,
                }}
              >
                <Icon type="material" name="reply" color="#9295a5" size={16} />
                <Text style={[{ color: '#9295a5' }]}> Replying to</Text>
                <Text
                  style={[
                    styles.repliedForText,
                    {
                      color: 'white',
                      lineHeight: 14,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {' '}
                  {tempMsg?.user?.firstName || tempMsg?.user?.fName}
                </Text>

                {contentType === 'image' ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text
                      style={[
                        styles.repliedForText,
                        {
                          color: '#9295a5',
                          flexWrap: 'wrap',
                          maxWidth: '90%',
                        },
                      ]}
                      numberOfLines={1}
                    >
                      {tempMsg.text.length > 0 ? '• ' + tempMsg.text : ' • '}
                    </Text>
                    {!tempMsg.text.length && (
                      <Icon
                        type="evilicon"
                        name="image"
                        size={15}
                        color="#9295a5"
                      />
                    )}
                    <Text
                      style={[styles.repliedForText, { color: '#9295a5' }]}
                      numberOfLines={1}
                    >
                      {!tempMsg?.text?.length ? 'Photo' : ''}
                    </Text>
                  </View>
                ) : contentType === 'document' ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text
                      style={[
                        styles.repliedForText,
                        {
                          color: '#9295a5',
                          flexWrap: 'wrap',
                          maxWidth: '90%',
                        },
                      ]}
                      numberOfLines={1}
                    >
                      {tempMsg.text.length > 0 ? ' •  ' + tempMsg.text : ' • '}
                    </Text>
                    {!tempMsg.text.length && (
                      <Icon
                        type="entypo"
                        name="attachment"
                        size={12}
                        color="#9295a5"
                      />
                    )}
                    <Text
                      style={[styles.repliedForText, { color: '#9295a5' }]}
                      numberOfLines={1}
                    >
                      {!tempMsg?.text?.length ? 'Attachment' : ''}
                    </Text>
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.repliedForText,
                      {
                        color: '#9295a5',
                        flexWrap: 'wrap',
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {'• ' + tempMsg.text}
                  </Text>
                )}
              </View>
              {contentType === 'image' && (
                <View style={{ position: 'absolute', right: 0 }}>
                  <Image
                    style={styles.replyImage}
                    source={{ uri: tempMsg.contentUrl || tempMsg.cUrl }}
                  />
                </View>
              )}
            </View>
          </View>
          <View>
            <Text style={{ padding: 5 }}>{currentMessage.text}</Text>
          </View>
        </TouchableOpacity>
      );
    }
  }
  return null;
};

const styles = StyleSheet.create({
  rplyContainer: {
    // padding: 5,
    // width: '90%',
    flexWrap: 'wrap',
    // marginLeft: 42,
    // backgroundColor: 'red',
    // marginBottom: 3,
    borderRadius: 5,
    borderWidth:1
  },
  repliedForText: {
    color: '#000',
    paddingLeft: 3,
  },
  repliedForLine: {
    width: 5,
  },
  repliedForTextContainer: {
    flexDirection: 'row',
    paddingBottom: 5,
  },
  repliedForContainer: { flexDirection: 'row' },
  borderRadiusRightTopBottom: {},
  replyImage: {
    height: 60,
    width: 60,
  },
});
