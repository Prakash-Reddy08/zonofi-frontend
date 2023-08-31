import React, { useContext, useRef, useState } from 'react';
import { Text, View, TouchableOpacity, Image, Linking } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import _isEmpty from 'lodash/isEmpty';
import { ActionSheetForMobile } from '../Chats';
import {
  CustomPopUp,
  ThemeContext,
  UploadToS3,
  RemoveFromS3,
  imageTitle,
  isWeb,
  CustomSvg,
} from '@zonofi/shared';
import { pickImagesWeb } from '@zonofi/seller-utilities';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { WarningModal } from './warningModal';
import {
  useUpdateUserMutation,
  useUploadWorkspaceDocumentsMutation,
  getWorkspaceId,
  useAppSelector,
  getUserData,
  useLazyGetDocumentsQuery,
  useLazyDeleteDocumentQuery,
} from '@zonofi/seller-rtk-store';

enum ActionType {
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}

export default (props) => {
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [deleteProfile, deleteProfileResponse] = useLazyDeleteDocumentQuery();
  const deleteRef = useRef();
  const [actionType, setActionType] = useState<ActionType>();
  const [profileModal, setProfileModal] = useState(false);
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
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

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

  const onDelete = async () => {
    deleteProfile({
      documentType: 'customer',
      entityId: userId,
      subType: 'passport_photo',
      sequenceNo: '1',
      workspaceId,
    });
  };

  const handleDeleteProfile = () => {
    if (deleteProfileResponse?.data?.length > 0) {
      deleteProfileResponse?.data?.forEach((x) => {
        RemoveFromS3(x?.url);
      });
    }
  };

  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  const renderAlterPopup = (icon) => (
    <CustomPopUp
      popupRef={deleteRef}
      icon={icon}
      event="click"
      arrow={false}
      color={theme.primary}
      position={['bottom left']}
      open={profileModal}
      onOpen={() => {
        props?.setModal(true);
        setProfileModal(true);
      }}
      onClose={() => {
        props?.setModal(false);
        setProfileModal(false);
      }}
      content={
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: theme?.menu?.background,
              borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
              height: profileResponse?.data?.length > 0 ? 78 : 45,
            },
          ]}
        >
          <View
            style={{
              width: '100%',
              height: 1,
              backgroundColor: theme.filter.divider,
            }}
          />
          {profileResponse?.data?.length > 0 && (
            <TouchableOpacity
              style={[
                styles.subContainer,
                {
                  backgroundColor:
                    actionType === ActionType.DELETE
                      ? theme.enableEdit
                        ? theme.input.label
                        : '#4481B41A'
                      : 'transparent',
                },
              ]}
              onPress={async () => {
                setWarningMessage('Are you sure, want to delete profile');
                setActionType(ActionType.DELETE);
                await onDelete();
                setProfileModal(false);
                setOpenWarningModal(true);
              }}
            >
              <Text
                style={{
                  color:
                    actionType === ActionType.DELETE
                      ? theme.enableEdit
                        ? '#fff'
                        : '#4481B4'
                      : theme.enableEdit
                      ? theme.input.label
                      : '#1D1D22',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                Delete Profile
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              styles.subContainer,
              {
                backgroundColor:
                  actionType === ActionType.UPDATE
                    ? theme.enableEdit
                      ? theme.input.label
                      : '#4481B41A'
                    : 'transparent',
              },
            ]}
            onPress={() => {
              setActionType(ActionType.UPDATE);
              if (!isWeb()) {
                setIsActionSheet(true);
              }
              setWarningMessage('Are you sure, want to update profile');
              setProfileModal(false);
              setOpenWarningModal(true);
            }}
          >
            <Text
              style={{
                color:
                  actionType === ActionType.UPDATE
                    ? theme.enableEdit
                      ? '#fff'
                      : '#4481B4'
                    : theme.enableEdit
                    ? theme.input.label
                    : '#1D1D22',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Update Profile
            </Text>
          </TouchableOpacity>
        </View>
      }
    />
  );

  const onUpload = async (media) => {
    const response = await upload({
      documentType: 'customer',
      entityId: userId,
      mimeType: media[0]?.mime,
      subType: 'passport_photo',
      sequenceNo: '1',
      workspaceId,
    }).unwrap();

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
      {renderAlterPopup(
        images.length ? (
          <View style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}>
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
          </View>
        ) : (
          <View>
            {(
              profileResponse?.data
                ? profileResponse?.data[0]?.url.length > 0
                : false
            ) ? (
              <View
                style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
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
              </View>
            ) : (
              <View
                style={[isWeb() ? styles.imageStyle : styles.imageMobileStyle]}
              >
                <View
                  style={[
                    styles.imageView,
                    {
                      backgroundColor: theme.enableEdit ? '#34353e' : '#E0D2F1',
                    },
                  ]}
                >
                  <Text
                    style={[fonts.regular, { color: '#000', fontSize: 40 }]}
                  >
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
              </View>
            )}
          </View>
        )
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
      <WarningModal
        open={openWarningModal}
        warningText={actionType === ActionType.UPDATE ? '' : undefined}
        warningMessage={renderWarningMessage}
        buttonText={profileResponse?.data?.length > 0 ? 'change profile' : 'upload'}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          handleDeleteProfile();
          actionType !== ActionType.DELETE && pickImage();
        }}
      />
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
  modalContainer: {
    elevation: 3,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    height: 144,
    width: 191,
    borderRadius: 4,
    marginLeft: 80,
    marginTop: -14,
    flexDirection: 'column',
  },
  subContainer: {
    flexDirection: 'row',
    height: 35,
    width: '100%',
    alignItems: 'center',
    paddingLeft: 10,
  },
});
