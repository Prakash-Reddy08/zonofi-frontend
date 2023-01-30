import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Image,
  TextInput,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { imageTitle, isWeb, titleTruncate } from '@zonofi/shared';
import { CustomAvatar, PreviewImageWrapper } from '../../lib';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
const isWebPlatform = isWeb();

interface StateProps {
  path: string;
  mime: string;
  contentUrl: string;
}

export const ImageModal = (props) => {
  const theme = useTheme();
  const {
    title,
    membersCount,
    images,
    imageText,
    onCloseModal,
    onChangeImageText,
    storeAndSendWebImages,
    storeAndSendImages,
    onAddmoreImages,
    accessType,
    avatar,
    handleDeleteImage,
  } = props;
  const [selectedImage, setIsSelectedImage] = useState<StateProps>({
    path: '',
    mime: '',
    contentUrl: '',
  });
  const [deletImage, setDeleteImage] = useState();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;

  const onKeyboardDidShow = (e) => {
    setKeyboardHeight(e.endCoordinates.height);
  };

  const onKeyboardDidHide = () => {
    setKeyboardHeight(0);
  };

  useEffect(() => {
    Keyboard.addListener('keyboardDidShow', onKeyboardDidShow);
    Keyboard.addListener('keyboardDidHide', onKeyboardDidHide);
    return () => {
      //@ts-ignore
      Keyboard.removeListener('keyboardDidShow', onKeyboardDidShow);
      //@ts-ignore
      Keyboard.removeListener('keyboardDidHide', onKeyboardDidHide);
    };
  }, []);

  useEffect(() => {
    console.log(images, '123333');
    setIsSelectedImage(images[0]);
  }, [images]);

  console.log(selectedImage, selectedImage, 'kokokok89');

  const renderInnerView = () => {
    return (
      <View style={styles.modalContainer}>
        <View
          style={{
            backgroundColor: isWeb() ? '#21222b' : '#020203',
            height: 65,
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: !isWeb() ? keyboardHeight + 20 : null,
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
            style={{ position: 'absolute', right: 20, top: 20 }}
            onPress={() => {
              if (isWeb()) {
                onCloseModal();
              } else {
                handleDeleteImage(selectedImage);
              }
            }}
          >
            {isWeb() ? (
              <Icon type="ionicon" name="trash" size={30} color="red" />
            ) : (
              <Icon
                type="antdesign"
                name="closecircleo"
                size={26}
                color="#9295a5"
              />
            )}
          </TouchableOpacity>
        </View>
        <View style={isWeb() ? styles.imageWebView : styles.imageView}>
          {selectedImage?.path && (
            <PreviewImageWrapper
              style={styles.image}
              //@ts-ignore
              uri={selectedImage?.path}
            />
          )}
        </View>
        <KeyboardAvoidingView style={styles.bottomView} behavior={'height'}>
          <View style={[styles.inputView]}>
            <TextInput
              value={imageText}
              onChangeText={onChangeImageText}
              placeholder="Write a caption…"
              placeholderTextColor="#9295a5"
              style={[
                fontSize.p1,
                fonts.regular,
                //@ts-ignore

                { color: colors.white, paddingLeft: 20, width: '90%' },
              ]}
            />
            <TouchableOpacity
              onPress={() => {
                if (!isWeb()) {
                  storeAndSendImages();
                } else {
                  storeAndSendWebImages();
                }
              }}
            >
              <Icon
                type="ionicon"
                name="md-send"
                size={20}
                color="#87E2BD"
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
          </View>
          {keyboardHeight < 1 && (
            <ScrollView
              horizontal
              keyboardShouldPersistTaps={'handled'}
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
                  alignSelf: 'center',
                  marginTop: 5,
                }}
              >
                {images?.map((image, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => setIsSelectedImage(image)}
                      //@ts-ignore
                      onMouseEnter={() => setDeleteImage(image)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Image
                        style={[
                          styles.imageStyles,
                          {
                            marginRight: 12,
                            borderWidth: selectedImage === image ? 1.5 : null,
                            borderColor:
                              selectedImage === image ? '#5bbe84' : null,
                          },
                        ]}
                        source={{
                          uri: image?.path ?? '',
                        }}
                      />
                      {deletImage === image && isWeb() && (
                        <TouchableOpacity
                          style={{
                            position: 'absolute',
                            right: -2,
                            top: -12,
                            marginRight: 5,
                          }}
                          onPress={() => {
                            handleDeleteImage(image);
                          }}
                        >
                          {/* <AntDesign
                            name="closecircle"
                            size={20}
                            color="#9295a5"
                          /> */}
                        </TouchableOpacity>
                      )}
                    </TouchableOpacity>
                  );
                })}
                <TouchableOpacity
                  onPress={onAddmoreImages}
                  style={[
                    styles.imageStyles,
                    {
                      backgroundColor: '#34353d',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Icon
                    type="ionicon"
                    name="add-sharp"
                    size={40}
                    color="#64e6ba"
                  />
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}
        </KeyboardAvoidingView>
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
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  modalContainer: {
    flex: 1,
    height: height,
    // justifyContent: 'center',
    backgroundColor: !isWeb() ? '#2d2f39' : 'transparent',
  },
  headerView: {
    backgroundColor: '#020203',
    height: 75,
    width: width,
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  marginLeftStyles: {
    marginLeft: 12,
  },
  subTitleTextStyle: {
    marginLeft: 12,
    marginTop: Platform.select({
      android: '-4rem',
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
  imageView: {
    justifyContent: 'center',
    flex: 1,
  },
  imageWebView: {
    justifyContent: 'center',
    height: '35rem',
  },
  bottomView: {
    height: 165,
    backgroundColor: '#21222b',
    paddingHorizontal: 10,
  },

  inputView: {
    borderWidth: 1,
    borderColor: '#4a4c57',
    borderRadius: 25,
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 15,
    marginTop: 10,
    marginBottom: 5,
  },
  image: {
    marginHorizontal: isWebPlatform ? '50rem' : undefined,
    borderRadius: 12,
    alignItems: 'center',
    overflow: 'hidden',
    justifyContent: 'center',
    height: isWebPlatform ? height - 280 : '100%',
    marginVertical: isWebPlatform ? '20rem' : undefined,
  },
  imageStyles: {
    width: 70,
    height: 70,
    borderRadius: 6,
    alignSelf: 'center',
    marginTop: -6,
  },
});
