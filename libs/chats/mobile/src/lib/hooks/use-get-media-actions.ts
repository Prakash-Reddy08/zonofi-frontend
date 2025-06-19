import { Alert, Dimensions, Platform } from 'react-native';
import ImagePicker, {
  Image as CropRectImage,
  Options,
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

const ACTUAL_WIDTH = Dimensions.get('screen').width;

const defaultPickerProps = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.5,
};

const X_PERMISSION = 'X Permission';
const X_OPEN_SETTINGS =
  'You can enable X Permissions clicking on Open Settings below or configure anytime in settings';

interface Params {
  onUploadPic: (media: CropRectImage) => void;
  onUploadDoc: (response: DocumentPickerResponse[]) => void;
  onClose: () => void;
  galleryOptions?: Options;
  cameraOptions?: Options;
}

export const useGetMediaActions = ({
  onUploadPic,
  onUploadDoc,
  onClose,
  galleryOptions,
  cameraOptions,
}: Params) => {
  const onCameraOpen = () => {
    try {
      ImagePicker.openCamera({
        ...defaultPickerProps,
        ...cameraOptions,
      } as Options).then(onUploadPic, onClose);
    } catch (error) {
      onClose();
    }
  };

  const onGalleryOpen = () => {
    try {
      ImagePicker.openPicker({
        ...defaultPickerProps,
        ...galleryOptions,
      } as Options).then(onUploadPic, onClose);
    } catch (error) {
      onClose();
    }
  };

  const onDocumentOpen = () => {
    const commonTypes = [
      DocumentPicker.types.pdf,
      DocumentPicker.types.doc,
      DocumentPicker.types.docx,
    ];

    const androidTypes = [
      'text/comma-separated-values',
      'text/csv',
      ...commonTypes,
    ];

    const iosTypes = [DocumentPicker.types.csv, ...commonTypes];

    try {
      DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: Platform.select({
          ios: iosTypes,
          android: androidTypes,
        }),
      }).then(onUploadDoc, onClose);
    } catch (error) {
      onClose();
    }
  };

  return {
    onCameraOpen,
    onGalleryOpen,
    onDocumentOpen,
  };
};
