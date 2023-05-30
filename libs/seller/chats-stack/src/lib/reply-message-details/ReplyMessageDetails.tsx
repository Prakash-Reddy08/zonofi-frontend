import React, {useContext} from 'react';
import { getMessageById, Message, User } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ThemeContext } from '@zonofi/shared';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
/* eslint-disable-next-line */
export interface ReplyMessageDetailsProps {
  currentMessage: Message;
  user: User;
}

export const ReplyMessageDetails: React.FC<ReplyMessageDetailsProps> = ({
  currentMessage,
  user,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  if (currentMessage.rFor || currentMessage.rFor) {
    const tempMsg = getMessageById(currentMessage.rFor || currentMessage.rFor);
    const contentType = tempMsg?.type ?? tempMsg?.type;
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
                      color: theme.text.primary,
                      lineHeight: 14,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {' '}
                  {tempMsg?.user?.fName || tempMsg?.user?.fName}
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
                    //TO-DO contenturl
                    //@ts-ignore
                    source={{ uri: tempMsg.cUrl || tempMsg.contentUrl }}
                  />
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>
      );
    }
  }
  return null;
};

const styles = StyleSheet.create({
  rplyContainer: {
    flexWrap: 'wrap',
    // backgroundColor: 'red',
    borderRadius: 5,
    borderWidth: 0,
    paddingTop: -20,
    position: 'absolute',
    paddingLeft: 54,
    marginTop: -16,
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
