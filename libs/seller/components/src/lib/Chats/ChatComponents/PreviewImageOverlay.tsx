import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Platform,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb, imageTitle, titleTruncate } from '@zonofi/seller-helpers';
import ProgressiveImage from '../../ProgressiveImage';
import CustomAvatar from '../../CustomAvatar';
import { useLinkTo } from '@react-navigation/native';

// removed seller store

// import { sessionOperations, mediaOperations } from '@zonofi/seller-store';
import PreviewImageWrapper from './PreviewImageWrapper';
import { BlurView } from '../../BlurView';

const isWebPlatform = isWeb();
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
const PreviewImageOverlay = (props) => {
  const theme = useTheme();
  const {
    mediaIDs,
    title,
    membersCount,
    accessType,
    onCloseModal,
    onDownload,
    avatar,
    // openForwardModal,
    onShareToWhatsapp,
  } = props;
  const [selectedPosition, setIsSelectedPosition] = useState(0);
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;
  const linkTo = useLinkTo();
  const onForward = () => {
    console.log('media item 09', mediaIDs);
    let mediaID = mediaIDs[selectedPosition];
    //@ts-ignore
    // let messageID = mediaOperations.getMediaItemById(mediaID).messageID;
    // if (isWeb()) {
    //   let url = `/forward?mediaID=${mediaID}`;
    //   openForwardModal({
    //     param: 'rootModal',
    //     value: { visible: true, url },
    //   });
    // } else {
    //   linkTo(`/admin/channels/forward?mediaID=${mediaID}`);
    // }
    // console.log(
    //   'forward url',
    //   `/admin/channels/forward?messageID=${messageID}&mediaID=${mediaID}`
    // );
  };
  let mediaID = mediaIDs[selectedPosition];
  //@ts-ignore
  // const mediaItem = mediaOperations.getMediaItemById(mediaID);

  const renderInnerView = () => {
    return (
      <View style={styles.modalContainer}>
        <View
          style={{
            backgroundColor: isWeb() ? '#21222b' : '#020203',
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
                {isWeb() ? titleTruncate(title, 45) : titleTruncate(title, 18)}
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
            onPress={() => onDownload(mediaIDs[selectedPosition])}
          >
            <Icon type="antdesign" name="download" size={25} color="#9295a5" />
          </TouchableOpacity>

          {!isWeb() && (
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
          )}
        </View>
        <View style={isWeb() ? styles.imageViewWeb : styles.imageViewMobile}>
          {isWeb() ? (
            <View>
              {/* <PreviewImageWrapper
                style={styles.imageWeb}
                uri={mediaItem.localPath}
              /> */}
            </View>
          ) : (
            <ProgressiveImage
              pinchable={true}
              imageStyle={styles.imageMobile}
              mediaID={mediaIDs[selectedPosition]}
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
          <BlurView />
          {renderInnerView()}
        </>
      ) : (
        <View style={styles.modalContainer}>{renderInnerView()}</View>
      )}
    </View>
  );
};
const styles = EStyleSheet.create({
  modalContainer: {
    flex: 1,
    height: height,
    // justifyContent: 'center',
    backgroundColor: !isWeb() ? '#2d2f39' : 'transparent',
  },
  marginLeftStyles: {
    marginLeft: '12rem',
  },
  subTitleTextStyle: {
    marginLeft: '12rem',
    marginTop: Platform.select({
      web: '4rem',
      android: '-4rem',
    }),
  },
  avtarStyle: {
    width: '40rem',
    height: '40rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '20rem',
    marginLeft: '5rem',
  },
  iconstyle: {
    paddingLeft: '5rem',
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
    paddingHorizontal: '12rem',
  },
  bottomView: {
    height: 155,
    backgroundColor: '#21222b',
    padding: '15rem',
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
    borderRadius: '25rem',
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
    height: !isWeb() && height - 220,
    // backgroundColor: 'blue',
  },
  imageWeb: {
    marginHorizontal: isWebPlatform ? '50rem' : undefined,
    borderRadius: '12rem',
    alignItems: 'center',
    overflow: 'hidden',
    justifyContent: 'center',
    height: isWebPlatform ? height - 280 : '100%',
    marginVertical: isWebPlatform ? '20rem' : undefined,
  },
  imageMobile: {
    marginHorizontal: isWeb() ? '70rem' : undefined,
    borderRadius: '6rem',
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    height: isWeb() ? height - 280 : '100%',
    marginVertical: isWeb() ? '20rem' : undefined,
    resizeMode: 'contain',
  },
  imageStyles: {
    width: '70rem',
    height: '70rem',
    borderRadius: '6rem',
    alignSelf: 'center',
    marginTop: '-10rem',
  },
});
export default connect(null, {
  // openForwardModal: sessionOperations.writeSessionData,
})(PreviewImageOverlay);
