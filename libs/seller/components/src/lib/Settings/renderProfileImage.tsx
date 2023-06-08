import React, { useContext, useState } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import { useTheme } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { isWeb, imageTitle, mediaService } from '@zonofi/seller-helpers';
import CustomAvatar from '../CustomAvatar';
import _isEmpty from 'lodash/isEmpty';
import { ActionSheetForMobile } from '../Chats';
import { ThemeContext } from '@zonofi/shared';
import { pickImagesWeb } from '@zonofi/seller-utilities';
// import ImagePicker from 'react-native-image-crop-picker';

export default (props) => {
  const { username, setIsSaveActive, setContentType, userData, throwError } =
    props;
  const theme2 = useTheme() as any;
  const { fonts } = theme2;
  const [images, setImages] = useState([]);
  const [isActionSheet, setIsActionSheet] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const pickImage = async () => {
    console.log('in pick image', 1);

    // removed seller store

    const media = await pickImagesWeb();
    if (setContentType) {
      setContentType(`${media[0]?.mime}`);
    }
    setImages(media);
    onUpload(media);
  };

  const onUpload = async (media) => {
    console.log('onUpload', media);
    let mediaItem = {
      contentUrl: `${userData.id}.${media[0].mime.split('/')[1]}`,
      userId: userData.id,
      mimeType: media[0]?.mime,
      localPath: media[0]?.path,
      destination: 'users',
    };
    const isUploaded = isWeb();
    // ? await mediaService.uploadMediaWeb(mediaItem)
    // : await mediaService.uploadMedia(mediaItem);

    console.log('isUploaded', isUploaded);
    if (setIsSaveActive) {
      setIsSaveActive(false);
    }
    saveUserProfilePic(media[0]?.mime);
  };

  const saveUserProfilePic = async (contentType) => {
    const userObj: any = {};

    if (contentType) {
      userObj.contentType = contentType;
    }
    const response = await props.updateUserToServer({
      userObj: userObj,
    });
    console.log('response', response);

    if (response?.status !== 200) {
      throwError();
    }
  };
  return (
    <View>
      {images.length ? (
        <TouchableOpacity
          style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
          onPress={() => {
            if (isWeb()) {
              pickImage();
            } else {
              setIsActionSheet(true);
            }
          }}
        >
          <Image
            style={[
              styles.imageView,
              {
                backgroundColor: theme.enableEdit
                  ? '#34353e'
                  : theme.linearGradient.secondary,
              },
            ]}
            source={{
              uri: images[0]?.path ?? images[0]?.uri,
            }}
            resizeMode="cover"
          />
          <View style={styles.addImageStyle}>
            <Icon
              type="material"
              name="camera-alt"
              style={[
                styles.editIconStyle,
                { color: theme.enableEdit ? '#000' : '#00C17F' },
              ]}
            />
          </View>
        </TouchableOpacity>
      ) : (
        <View>
          {_isEmpty(userData?.avatar) ? (
            <TouchableOpacity
              style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
              onPress={() => {
                if (isWeb()) {
                  pickImage();
                } else {
                  setIsActionSheet(true);
                }
              }}
            >
              <View
                style={[
                  styles.imageView,
                  {
                    backgroundColor: theme.enableEdit
                      ? '#34353e'
                      : theme.linearGradient.secondary,
                  },
                ]}
              >
                <Text
                  style={[fonts.regular, { color: '#1ec17f', fontSize: 51 }]}
                >
                  {imageTitle(userData?.firstName, 1)}
                </Text>
              </View>
              <View style={styles.addImageStyle}>
                <Icon
                  type="material"
                  name="camera-alt"
                  style={[
                    styles.editIconStyle,
                    { color: theme.enableEdit ? '#000' : '#00C17F' },
                  ]}
                />
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
              onPress={() => {
                if (isWeb()) {
                  pickImage();
                } else {
                  setIsActionSheet(true);
                }
              }}
            >
              <CustomAvatar
                style={[
                  styles.imageView,
                  {
                    backgroundColor: theme.enableEdit
                      ? '#34353e'
                      : theme.linearGradient.secondary,
                  },
                ]}
                userName={username}
                source={userData?.avatar}
                title={imageTitle(username)}
              />
              <View style={styles.addImageStyle}>
                <Icon
                  type="material"
                  name="camera-alt"
                  style={[
                    styles.editIconStyle,
                    { color: theme.enableEdit ? '#000' : '#00C17F' },
                  ]}
                />
              </View>
            </TouchableOpacity>
          )}
        </View>
      )}
      {isActionSheet && (
        <ActionSheetForMobile
          isModalVisible={isActionSheet}
          onPressGallery={() => {
            setIsActionSheet(false);
            // ImagePicker.openPicker({
            //   multiple: true,
            //   mediaType: 'photo',
            // }).then(async (image) => {
            //   const resizedPics = await ResizeImages(image);
            //   setImages(resizedPics);
            //   onUpload(resizedPics);
            //   setIsActionSheet(false);
            // });
          }}
          onPressCamera={() => {
            setIsActionSheet(false);
            // ImagePicker.openCamera({
            //   useFrontCamera: true,
            // })
            //   .then(async (image) => {
            //     const resizedPics = await ResizeImages(image);
            //     setImages(resizedPics);
            //     onUpload(resizedPics);
            //     setIsActionSheet(false);
            //   })
            //   .catch((e) => console.log(e));
          }}
          onModalClose={() => setIsActionSheet(false)}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  imageView: {
    width: '102rem',
    height: '102rem',
    borderRadius: '51rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#34353e',
    marginBottom: '15rem',
  },
  imageStyle: {
    width: '102rem',
    height: '102rem',
    // alignSelf: 'center',
    marginBottom: '15rem',
  },
  imageMobileStyle: {
    width: '102rem',
    height: '102rem',
    alignSelf: 'center',
    marginBottom: '15rem',
  },
  addImageStyle: {
    position: 'absolute',
    bottom: '4rem',
    right: '-4rem',
    backgroundColor: '#87e2bd',
    width: '28rem',
    height: '28rem',
    borderRadius: '14rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIconStyle: {
    // color: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16rem',
    alignSelf: 'center',
    marginLeft: '2rem',
    marginTop: '2rem',
  },
});
