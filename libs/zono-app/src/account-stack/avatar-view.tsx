import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import React from 'react';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import { isEmpty } from 'lodash';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { androidCameraPermission, uploadToS3 } from '../helpers';
import RNFetchBlob from 'react-native-blob-util';
import { UploadProfileModal } from './upload-profile-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ACTUAL_WIDTH, Encoding, Strings } from '../constants';

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: true,
  freeStyleCropEnabled: true,
};

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.3;

export const AvatarView: React.FC = () => {
  const [profilePic, setProfilePic] = React.useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const [getUserProfile, userProfileResponse] = useLazyGetDocumentsQuery();
  const [fetchPresignedUrl] = useUploadWorkspaceDocumentsMutation();
  const uploadProfileModalRef = React.useRef<BottomSheetModal>(null);

  React.useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = () => {
    return getUserProfile({
      sequenceNo: Strings.ONE,
      subType: Strings.PASSPORT_PHOTO,
      entityId: userData.id,
      workspaceId,
      documentType: Strings.CUSTOMER,
    });
  };

  React.useEffect(() => {
    if (userProfileResponse.isSuccess) {
      setProfilePic(userProfileResponse.data?.[0]?.url);
    }
  }, [userProfileResponse]);

  const onUploadPic = async (media: CropRectImage) => {
    onCloseProfileModal();

    try {
      const response = await fetchPresignedUrl({
        documentType: Strings.CUSTOMER,
        entityId: userData.id,
        mimeType: media?.mime,
        subType: Strings.PASSPORT_PHOTO,
        sequenceNo: Strings.ONE,
        workspaceId,
      }).unwrap();

      const imageBlob = await RNFetchBlob.fs.readFile(
        media.path,
        Encoding.BASE_64
      );

      await uploadToS3(response.presignedUrl, imageBlob);
      fetchProfile();
    } catch (e) {}
  };

  const onOpenUploadModal = async () => {
    const permissionStatus = await androidCameraPermission();
    if (permissionStatus) {
      uploadProfileModalRef.current?.present();
    }
  };

  const onCloseProfileModal = () => {
    uploadProfileModalRef.current?.close();
  };

  const onCameraOpen = () => {
    ImagePicker.openCamera(pickerProps).then(onUploadPic, onCloseProfileModal);
  };

  const onGalleryOpen = () => {
    ImagePicker.openPicker(pickerProps).then(onUploadPic, onCloseProfileModal);
  };

  return (
    <>
      <TouchableOpacity
        style={[globalStyles.alignItemsCenter, globalStyles.borderRd50]}
        onPress={onOpenUploadModal}
      >
        {isEmpty(profilePic) ? (
          // @ts-ignore
          <SVGS.EmptyAvatar width={IMAGE_DIMENTION} height={IMAGE_DIMENTION} />
        ) : (
          <Image
            source={{ uri: profilePic }}
            style={[
              globalStyles.borderRd100,
              {
                width: IMAGE_DIMENTION,
                height: IMAGE_DIMENTION,
              },
            ]}
            resizeMode="cover"
          />
        )}
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posTop50,
            globalStyles.posRightMin20,
            globalStyles.borderSolid3,
            globalStyles.borderRd50,
            globalStyles.p5,
            {
              backgroundColor: colors['lightTheme'].secondary,
              borderColor: colors['lightTheme'].grey97Opacity,
            },
          ]}
        >
          <SVGS.CameraIcon />
        </View>
      </TouchableOpacity>
      <UploadProfileModal
        ref={uploadProfileModalRef}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
      />
    </>
  );
};
