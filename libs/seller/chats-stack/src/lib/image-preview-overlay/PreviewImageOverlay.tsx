import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Platform,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb, imageTitle, titleTruncate } from '@zonofi/shared';
import { ProgressiveImage, CustomAvatar, PreviewImageWrapper } from '../../lib';
import { useLinkTo } from '@react-navigation/native';
import { getMediaItemById } from '@zonofi/seller-rtk-store';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
export const PreviewImageOverlay = (props) => {
  const theme = useTheme();
  const {
    media,
    title,
    membersCount,
    accessType,
    onCloseModal,
    onDownload,
    avatar,
    onShareToWhatsapp,
  } = props;

  const [selectedPosition, setIsSelectedPosition] = useState(0);
  const mediaIDs = media?.ids;
  const messageId = media?.messageId;
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;
  const linkTo = useLinkTo();
  const onForward = () => {
    const mediaID = mediaIDs[selectedPosition];
    linkTo(`/admin/channels/forward?mediaID=${mediaID}`);
  };
  const mediaID = mediaIDs[selectedPosition];
  const mediaItem = getMediaItemById(mediaID);

  const renderInnerView = () => {
    return (
      <View style={[styles.modalContainer]}>
        <View
          style={{
            backgroundColor: '#020203',
            height: 65,
            flexDirection: 'row',
            alignItems: 'center',
            ...Platform.select({
              web: {
                borderLeftColor: '#34353e',
                borderLeftWidth: 1,
                borderRightColor: '#34353e',
                borderRightWidth: 1,
              },
            }),
          }}
        >
          <TouchableOpacity onPress={onCloseModal}>
            <Icon
              type="ionicon"
              name="chevron-back"
              //@ts-ignore
              color={colors.white}
              size={32}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 5,
              }}
            />
          </TouchableOpacity>
          <CustomAvatar
            style={[styles.avtarStyle]}
            userName={title}
            source={avatar}
            title={imageTitle(title, 1)}
          />
          <View>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  fonts.regular,
                  fontSize.h3,
                  styles.marginLeftStyles,
                  //@ts-ignore
                  { color: colors.white },
                ]}
              >
                {titleTruncate(title, 18)}
              </Text>
              {accessType === 'PVT' && (
                <Icon
                  type="material"
                  name="lock"
                  size={18}
                  color="#fff"
                  style={styles.iconstyle}
                />
              )}
            </View>
            {accessType === 'PVT' && (
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  styles.subTitleTextStyle,
                  fontSize.p10,
                  { color: '#9295a5', letterSpacing: 1.2 },
                ]}
              >
                {membersCount.count ? membersCount.count : membersCount} TEAM
                MEMBERS
              </Text>
            )}
          </View>
          <TouchableOpacity
            onPress={onForward}
            style={{
              position: 'absolute',
              right: isWeb() ? 75 : 100,
              top: 20,
            }}
          >
            <Icon
              type="entypo"
              name="forward"
              size={25}
              color="#9295a5"
              // style={{marginRight: 10}}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              position: 'absolute',
              right: isWeb() ? 30 : 55,
              top: 20,
            }}
            onPress={() => onDownload(mediaIDs[selectedPosition], messageId)}
          >
            <Icon type="antdesign" name="download" size={25} color="#9295a5" />
          </TouchableOpacity>

          {
            <TouchableOpacity
              style={{ position: 'absolute', right: 10, top: 20 }}
              // onPress={}
              onPress={() => {
                onShareToWhatsapp(mediaIDs[selectedPosition]);
                onCloseModal();
              }}
            >
              <Icon
                type="antdesign"
                name="closecircleo"
                // name="sharealt"
                size={25}
                color="#9295a5"
                // style={{marginRight: 10}}
              />
            </TouchableOpacity>
          }
        </View>
        <View style={isWeb() ? styles.imageViewWeb : styles.imageViewMobile}>
          {isWeb() ? (
            <View>
              <PreviewImageWrapper
                style={styles.imageWeb}
                uri={mediaItem.content}
              />
            </View>
          ) : (
            <ProgressiveImage
              pinchable={true}
              imageStyle={styles.imageMobile}
              mediaID={mediaIDs[selectedPosition]}
              messageId={messageId}
            />
          )}
          {isWeb() && mediaIDs?.length > 1 && selectedPosition >= 1 && (
            <TouchableOpacity
              style={{ position: 'absolute', left: 20, top: '42%' }}
              onPress={() => {
                if (selectedPosition !== 0) {
                  setIsSelectedPosition(selectedPosition - 1);
                }
              }}
            >
              <Icon
                type="feather"
                name="arrow-left-circle"
                size={30}
                color="#34353e"
              />
            </TouchableOpacity>
          )}
          {isWeb() &&
            mediaIDs?.length > 1 &&
            selectedPosition !== mediaIDs.length - 1 && (
              <TouchableOpacity
                style={{ position: 'absolute', right: 20, top: '42%' }}
                onPress={() => {
                  if (selectedPosition !== mediaIDs.length - 1) {
                    setIsSelectedPosition(selectedPosition + 1);
                  }
                }}
              >
                <Icon
                  type="feather"
                  name="arrow-right-circle"
                  size={30}
                  color="#34353e"
                />
              </TouchableOpacity>
            )}
        </View>
        <View style={styles.bottomView}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              alignSelf: 'center',
              paddingHorizontal: 10,
              maxWidth: '100%',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 15,
              }}
            >
              {mediaIDs?.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setIsSelectedPosition(index)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      ...Platform.select({
                        web: {
                          outlineWidth: 0,
                          outlineColor: 'transparent',
                          outlineOffset: 0,
                        },
                      }),
                    }}
                  >
                    <ProgressiveImage
                      imageStyle={[
                        styles.imageStyles,
                        {
                          marginRight: 8,
                          borderWidth: index === selectedPosition ? 1.5 : null,
                          borderColor:
                            index === selectedPosition ? '#5bbe84' : null,
                        },
                      ]}
                      mediaID={item}
                      messageId={messageId}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </View>
    );
  };
  return (
    <View>
      {isWeb() ? (
        <>
          <View style={styles.blur} />
          {renderInnerView()}
        </>
      ) : (
        <View style={styles.modalContainer}>{renderInnerView()}</View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    height: height,
    // justifyContent: 'center',
    backgroundColor: !isWeb() ? '#2d2f39' : 'transparent',
  },
  marginLeftStyles: {
    marginLeft: 12,
  },
  subTitleTextStyle: {
    marginLeft: 12,
    marginTop: Platform.select({
      web: 4,
      android: 4,
    }),
  },
  avtarStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 5,
  },
  iconstyle: {
    paddingLeft: 5,
    alignSelf: 'center',
  },
  headerView: {
    backgroundColor: '#020203',
    height: 75,
    width: width,
    position: 'absolute',
    top: -50,
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  bottomView: {
    height: 155,
    backgroundColor: '#21222b',
    padding: 15,
    flex: 1,
    alignItems: 'center',
    ...Platform.select({
      web: {
        borderLeftColor: '#34353e',
        borderLeftWidth: 1,
        borderRightColor: '#34353e',
        borderRightWidth: 1,
      },
    }),
  },
  inputView: {
    borderWidth: 1,
    borderColor: '#4a4c57',
    borderRadius: 25,
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageViewWeb: {
    justifyContent: 'center',
    flex: 1,
  },
  imageViewMobile: {
    justifyContent: 'center',
    // flex: 1,
    height: !isWeb() ? height - 220 : 0,
    // backgroundColor: 'blue',
  },
  imageWeb: {
    marginHorizontal: 50,
    borderRadius: 12,
    alignItems: 'center',
    overflow: 'hidden',
    justifyContent: 'center',
    height: '100%',
  },
  imageMobile: {
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    height: '100%',
    resizeMode: 'contain',
  },
  imageStyles: {
    width: 70,
    height: 70,
    borderRadius: 6,
    alignSelf: 'center',
    marginTop: -10,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
});
