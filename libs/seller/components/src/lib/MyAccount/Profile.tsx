import React, { useContext, useRef, useState } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/common';
import {
  CustomPopUp,
  ThemeContext,
  imageTitle,
  imagePicker,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { WarningModal } from './warningModal';
import {
  useUploadWorkspaceDocumentsMutation,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyDeleteDocumentQuery,
  User,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { UserDetails } from './UserProfile';
import { UploadToS3, RemoveFromS3 } from '@zonofi/common';

enum ActionType {
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}
interface ProfileProps {
  userData: User;
  details: UserDetails;
  setDetails: React.Dispatch<React.SetStateAction<UserDetails>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Profile: React.FC<ProfileProps> = ({
  userData,
  details,
  setDetails,
  setIsSaveActive,
  setModal,
}) => {
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [deleteProfile, deleteProfileResponse] = useLazyDeleteDocumentQuery();
  const deleteRef = useRef();
  const [actionType, setActionType] = useState<ActionType>();
  const [profileModal, setProfileModal] = useState(false);
  const theme2 = useTheme() as any;
  const { fonts } = theme2;
  const [getProfile, profileResponse] = useLazyGetDocumentsQuery();
  const [images, setImages] = useState([]);
  const [isActionSheet, setIsActionSheet] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [percentCompleted, setPercentCompleted] = useState(0);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const workspace = useAppSelector(getWorkspace);

  const pickImage = async () => {
    const media = await imagePicker();
    setDetails({ ...details, contentType: `${media[0]?.mime}` });

    await handleDeleteProfile();
    setImages(media);
    onUpload(media);
  };

  const fetchProfile = () => {
    getProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: workspaceId,
      workspaceId,
      documentType: 'customer',
    });
  };



  React.useEffect(() => {
    fetchProfile();
  }, []);

  const onUploadProgress = (e: any) => {
    setPercentCompleted(Math.round((e.loaded * 100) / e.total));
  };

  const onDelete = async () => {
    deleteProfile({
      documentType: 'customer',
      entityId: workspaceId,
      subType: 'passport_photo',
      sequenceNo: '1',
      workspaceId,
    });
  };

  const handleDeleteProfile = () => {
    if (deleteProfileResponse?.data?.length > 0) {
      deleteProfileResponse?.data?.forEach(async (x) => {
        try {
          const res = await RemoveFromS3(x?.url);
          setTimeout(() => {
            if (res) {
              fetchProfile();
              setImages([]);
            }
          }, 1000);
        } catch (e) {
          setImages([]);
          console.log('error', e);
        }
      });
    }
    setOpenWarningModal(false);
  };

  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  const renderAlterPopup = (icon) => {
    return (
      <CustomPopUp
        popupRef={deleteRef}
        icon={icon}
        event="click"
        arrow={false}
        position={['bottom left']}
        open={profileModal}
        onOpen={() => {
          setModal(true);
          setProfileModal(true);
        }}
        onClose={() => {
          setModal(false);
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
                if (profileResponse?.data?.length > 0) {
                  setOpenWarningModal(true);
                  setWarningMessage('Are you sure, want to Re Upload');
                } else {
                  pickImage();
                }
                if (!isWeb()) {
                  setIsActionSheet(true);
                }
                setProfileModal(false);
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
                {profileResponse?.data?.length > 0
                  ? 'Re Upload'
                  : 'Upload Profile Photo'}
              </Text>
            </TouchableOpacity>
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
                  setWarningMessage('Are you sure, want to remove profile');
                  await onDelete();
                  setActionType(ActionType.DELETE);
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
                  Remove
                </Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    );
  };

  const onUpload = async (media) => {
    const response = await upload({
      documentType: 'customer',
      entityId: workspaceId,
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
    try {
      await UploadToS3(presignedUrl, { ...mediaItem }, onUploadProgress);
      fetchProfile();
    } catch (e) {
      console.log('error', e);
    }

    setOpenWarningModal(false);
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
                // uri: images[0]?.path ?? images[0]?.uri,
                uri: workspace?.profilePic,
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
              profileResponse?.data?.length > 0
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

      {/* {isActionSheet && (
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
      )} */}
      <WarningModal
        open={openWarningModal}
        warningText={actionType === ActionType.UPDATE ? '' : undefined}
        warningMessage={renderWarningMessage}
        buttonText={actionType === ActionType.DELETE ? 'Remove' : 'Re Upload'}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          actionType === ActionType.DELETE
            ? handleDeleteProfile()
            : pickImage();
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
    alignItems: 'center',
    paddingLeft: 10,
  },
});
