import React, { useContext, useState } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import _isEmpty from 'lodash/isEmpty';
import { ActionSheetForMobile } from '../Chats';
import { ThemeContext, UploadToS3, imageTitle, isWeb } from '@zonofi/shared';
import { pickImagesWeb } from '@zonofi/seller-utilities';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  useUpdateUserMutation,
  useUploadWorkspaceDocumentsMutation,
  getWorkspaceId,
  useAppSelector,
  getUserData,
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';

export default (props) => {
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const { username, setIsSaveActive, setContentType, userData, throwError } =
    props;
  const theme2 = useTheme() as any;
  const { fonts } = theme2;
  const [getProfile, profileResponse] = useLazyGetDocumentsQuery();
  const [images, setImages] = useState([]);
  const [isActionSheet, setIsActionSheet] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [percentCompleted, setPercentCompleted] = useState(0);
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserData).id;

  const pickImage = async () => {
    const media = await pickImagesWeb();
    if (setContentType) {
      setContentType(`${media[0]?.mime}`);
    }
    setImages(media);
    onUpload(media);
  };

  React.useEffect(() => {
    getProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: userId,
      workspaceId,
      documentType: 'customer',
    });
  }, []);

  const onUploadProgress = (e: any) => {
    setPercentCompleted(Math.round((e.loaded * 100) / e.total));
  };

  const onUpload = async (media) => {
    const response = await upload({
      documentType: 'customer',
      entityId: userId,
      mimeType: media[0]?.mime,
      subType: 'passport_photo',
      sequenceNo: '1',
      workspaceId,
    }).unwrap();

    console.log('isUploaded', response?.presignedUrl);
    if (setIsSaveActive) {
      setIsSaveActive(false);
    }
    saveUserProfilePic(response?.presignedUrl, media);
  };

  const saveUserProfilePic = async (presignedUrl, media) => {
    const mediaItem = {
      uri: media[0]?.path,
      type: media[0]?.mime,
    };
    await UploadToS3(presignedUrl, { ...mediaItem }, onUploadProgress);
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
                backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
              },
            ]}
            source={{
              uri: images[0]?.path ?? images[0]?.uri,
            }}
            resizeMode="cover"
          />
          <View
            style={[
              styles.addImageStyle,
              { borderColor: theme.enableEdit ? '#ededed' : '#fff' },
            ]}
          >
            <Z_SVGS.PencilIcon />
          </View>
        </TouchableOpacity>
      ) : (
        <View>
          {(
            profileResponse?.data
              ? profileResponse?.data[0]?.url.length > 0
              : false
          ) ? (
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
                    backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
                  },
                ]}
                source={{
                  uri: profileResponse?.data
                    ? profileResponse?.data[0]?.url
                    : '',
                }}
                resizeMode="cover"
              />
              <View
                style={[
                  styles.addImageStyle,
                  { borderColor: theme.enableEdit ? '#ededed' : '#fff' },
                ]}
              >
                <Z_SVGS.PencilIcon />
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
              <View
                style={[
                  styles.imageView,
                  {
                    backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
                  },
                ]}
              >
                <Text style={[fonts.regular, { color: '#000', fontSize: 40 }]}>
                  {userData?.firstName
                    ? imageTitle(userData?.firstName, 2)
                    : 'NA'}
                </Text>
              </View>
              <View
                style={[
                  styles.addImageStyle,
                  { borderColor: theme.enableEdit ? '#ededed' : '#fff' },
                ]}
              >
                <Z_SVGS.PencilIcon />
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
          }}
          onPressCamera={() => {
            setIsActionSheet(false);
          }}
          onModalClose={() => setIsActionSheet(false)}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  imageView: {
    width: 100,
    height: 100,
    borderRadius: '50rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#E0D2F1',
    marginBottom: 5,
    elevation: 3, // Android elevation
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
  imageStyle: {
    width: 100,
    height: 100,
    // alignSelf: 'center',
    marginBottom: 10,
    marginTop: 5,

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
    backgroundColor: '#DFE0E0',
    width: '28rem',
    height: '28rem',
    borderRadius: '14rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderStyle: 'solid',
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
