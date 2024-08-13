import { Alert, Platform } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../constants';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import {
  PERMISSIONS,
  RESULTS,
  check,
  openSettings,
  request,
} from 'react-native-permissions';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: false,
  freeStyleCropEnabled: true,
};

interface Params {
  onUploadPic: (media: CropRectImage) => void;
  onUploadDoc: (response: DocumentPickerResponse[]) => void;
  onClose: () => void;
}

export const useGetMediaActions = ({
  onUploadPic,
  onUploadDoc,
  onClose,
}: Params) => {
  const showAlert = (type: 'Gallery' | 'Camera' | 'Document') => {
    Alert.alert(
      Strings.X_PERMISSION.replace('X', type),
      Strings.X_OPEN_SETTINGS.replace('X', type),
      [
        {
          text: Strings.OPEN_SETTINGS,
          style: 'cancel',
          onPress: () => {
            openSettings().catch(() => {});
          },
        },
        {
          text: Strings.OK,
          onPress: onClose,
        },
      ],
      { cancelable: false }
    );
  };

  const requestCameraPermission = () => {
    request(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openCamera(pickerProps).then(onUploadPic, onClose);
          break;
        case RESULTS.LIMITED:
          ImagePicker.openCamera(pickerProps).then(onUploadPic, onClose);
          break;
        case RESULTS.BLOCKED:
          showAlert('Camera');
          break;
        default:
          onClose();
          break;
      }
    });
  };

  const requestGalleryPermission = () => {
    request(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    ).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openPicker(pickerProps).then(onUploadPic, onClose);
          break;
        case RESULTS.LIMITED:
          ImagePicker.openPicker(pickerProps).then(onUploadPic, onClose);
          break;
        case RESULTS.BLOCKED:
          // showAlert('Gallery');
          ImagePicker.openPicker(pickerProps).then(onUploadPic, onClose);
          break;
        default:
          onClose();
          break;
      }
    });
  };

  const requestDocumentPermission = () => {
    request(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    ).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          DocumentPicker.pick({
            presentationStyle: 'fullScreen',
          }).then(onUploadDoc, onClose);
          break;
        case RESULTS.LIMITED:
          DocumentPicker.pick({
            presentationStyle: 'fullScreen',
          }).then(onUploadDoc, onClose);
          break;
        case RESULTS.BLOCKED:
          //  showAlert('Document');
          DocumentPicker.pick({
            presentationStyle: 'fullScreen',
          }).then(onUploadDoc, onClose);
          break;
        default:
          onClose;
          break;
      }
    });
  };

  const onCameraOpen = () => {
    check(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA)
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            onClose();
            break;
          case RESULTS.DENIED:
            requestCameraPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openCamera(pickerProps).then(onUploadPic, onClose);
            break;
          case RESULTS.GRANTED:
            ImagePicker.openCamera(pickerProps).then(onUploadPic, onClose);
            break;
          case RESULTS.BLOCKED:
            showAlert('Camera');
            break;
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const onGalleryOpen = () => {
    check(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    )
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            onClose();
            break;
          case RESULTS.DENIED:
            requestGalleryPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openPicker(pickerProps).then(onUploadPic, onClose);
            break;
          case RESULTS.GRANTED:
            ImagePicker.openPicker(pickerProps).then(onUploadPic, onClose);
            break;
          case RESULTS.BLOCKED:
            showAlert('Gallery');
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        onClose();
      });
  };

  const onDocumentOpen = () => {
    check(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    )
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            onClose();
            break;
          case RESULTS.DENIED:
            requestDocumentPermission();
            break;
          case RESULTS.LIMITED:
            DocumentPicker.pick({
              presentationStyle: 'fullScreen',
            }).then(onUploadDoc, onClose);
            break;
          case RESULTS.GRANTED:
            DocumentPicker.pick({
              presentationStyle: 'fullScreen',
            }).then(onUploadDoc, onClose);
            break;
          case RESULTS.BLOCKED:
            showAlert('Document');
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        onClose();
      });
  };

  return {
    onCameraOpen,
    onGalleryOpen,
    onDocumentOpen,
  };
};
