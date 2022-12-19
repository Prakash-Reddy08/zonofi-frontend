import React from 'react';
import { Text, View, TouchableOpacity, Image, Dimensions } from 'react-native';
import _ from 'lodash';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { isWeb } from '@zonofi/shared';
import { getMessageById } from '@zonofi/seller-rtk-store';

const width = Dimensions.get('window').width;

export const RenderReply = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const renderRepliedFor = () => {
    const { currentMessage, user } = props;
    if (currentMessage.repliedFor) {
      const tempMsg = getMessageById(currentMessage.repliedFor);
      if (!_.isEmpty(tempMsg)) {
        return (
          <TouchableOpacity activeOpacity={0.7} style={styles.rplyContainer}>
            <View style={[styles.borderRadiusRightTopBottom]}>
              <View style={styles.repliedForContainer}>
                {/* <View style={styles.repliedForLine} /> */}
                <View
                  style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    //TO-DO
                    //@ts-ignore
                    paddingRight: tempMsg.contentType === 'image' ? 10 : 0,
                  }}
                >
                  <Icon
                    type="material"
                    name="reply"
                    color="#9295a5"
                    size={16}
                  />
                  <Text
                    style={[fonts.regular, fontSize.p0, { color: '#9295a5' }]}
                  >
                    {' '}
                    Replying to
                  </Text>
                  <Text
                    style={[
                      //@ts-ignore
                      fonts.semiBold,
                      fontSize.p0,
                      styles.repliedForText,
                      {
                        //@ts-ignore
                        color: colors.white,
                        lineHeight: 14,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {' '}
                    {
                      //TO-DO
                      //@ts-ignore
                      tempMsg?.user?.firstName
                    }
                  </Text>

                  {
                    //TO-DO
                    //@ts-ignore
                    tempMsg.contentType === 'image' ? (
                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                      >
                        <Text
                          style={[
                            fonts.regular,
                            fontSize.p0,
                            styles.repliedForText,
                            {
                              color: '#9295a5',
                              flexWrap: 'wrap',
                              maxWidth: isWeb() ? width / 2 : '90%',
                            },
                          ]}
                          numberOfLines={1}
                        >
                          {tempMsg.text.length > 0
                            ? '• ' + tempMsg.text
                            : ' • '}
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
                          style={[
                            fonts.regular,
                            fontSize.p0,
                            styles.repliedForText,
                            { color: '#9295a5' },
                          ]}
                          numberOfLines={1}
                        >
                          {!tempMsg?.text?.length ? 'Photo' : ''}
                        </Text>
                      </View>
                    ) : //TO-DO
                    //@ts-ignore
                    tempMsg.contentType === 'document' ? (
                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                      >
                        <Text
                          style={[
                            fonts.regular,
                            fontSize.p0,
                            styles.repliedForText,
                            {
                              color: '#9295a5',
                              flexWrap: 'wrap',
                              maxWidth: isWeb() ? width / 2 : '90%',
                            },
                          ]}
                          numberOfLines={1}
                        >
                          {tempMsg.text.length > 0
                            ? ' •  ' + tempMsg.text
                            : ' • '}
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
                          style={[
                            fonts.regular,
                            fontSize.p0,
                            styles.repliedForText,
                            { color: '#9295a5' },
                          ]}
                          numberOfLines={1}
                        >
                          {!tempMsg?.text?.length ? 'Attachment' : ''}
                        </Text>
                      </View>
                    ) : (
                      <Text
                        style={[
                          fonts.regular,
                          fontSize.p0,
                          styles.repliedForText,
                          {
                            color: '#9295a5',
                            flexWrap: 'wrap',
                            width: isWeb() ? width / 2 : null,
                          },
                        ]}
                        numberOfLines={1}
                      >
                        {'• ' + tempMsg.text}
                      </Text>
                    )
                  }
                </View>
                {
                  //TO-DO
                  //@ts-ignore
                  tempMsg.contentType === 'image' && (
                    <View style={{ position: 'absolute', right: 0 }}>
                      <Image
                        style={styles.replyImage}
                        source={{
                          uri:
                            //TO-DO
                            //@ts-ignore
                            tempMsg.contentUrl,
                        }}
                      />
                    </View>
                  )
                }
              </View>
            </View>
            {/* <View>
              <Text style={{padding: 5}}>{currentMessage.text}</Text>
            </View> */}
          </TouchableOpacity>
        );
      }
    }
    return null;
  };

  return <View>{renderRepliedFor()}</View>;
};

const styles = EStyleSheet.create({
  rplyContainer: {
    padding: 5,
    // backgroundColor: '#fff',
    width: '90%',
    flexWrap: 'wrap',
    marginLeft: '42rem',
    // backgroundColor: 'red',
    marginBottom: 3,
    borderRadius: 5,
  },
  repliedForText: {
    color: '#000',
    paddingLeft: '3rem',
    // paddingTop: 5,
    // fontSize: 14,
    // fontFamily: 'FiraSans-Regular',
  },
  repliedForLine: {
    // height: '100%',
    // minHeight: 60,
    width: 5,
    // backgroundColor: '#3683c1',
    // borderTopLeftRadius: 15,
    // borderBottomLeftRadius: 15,
  },
  repliedForTextContainer: {
    flexDirection: 'row',
    paddingBottom: 5,
  },
  repliedForContainer: { flexDirection: 'row' },
  borderRadiusRightTopBottom: {
    // borderTopRightRadius: 5,
    // borderBottomRightRadius: 5,
    // minHeight: 60,
  },
  replyImage: {
    height: 60,
    width: 60,
  },
});
