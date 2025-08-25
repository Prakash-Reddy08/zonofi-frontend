import { useNavigation } from '@react-navigation/native';
import DocumentPicker, { types } from 'react-native-document-picker';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import {
  ErrorVariants,
  TrackEventType,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  updateIsDistributorFlow,
  updateSelectedPrincipal,
  updatefromSellerAction,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../../../constants';
import { Strings } from '../../../locales';
import { Platform } from 'react-native';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const useCreateOrderActions = (onModalClose?: () => void) => {
  const navigation = useNavigation();
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);

  const dispatchError = () => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: 'error',
      }),
    );
  };

  const onUploadPic = async (media: { path: string; mime: string }) => {
    onModalClose?.();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.ORDER_PROCESS_SCREEN,
      params: {
        fileSource: media?.path,
        contentType: media?.mime,
      },
    });
  };

  const onUploadDoc = (file: { fileSource: string; contentType: string }) => {
    onModalClose?.();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.ORDER_PROCESS_SCREEN,
      params: {
        fileSource: file?.fileSource,
        contentType: file?.contentType,
      },
    });
  };

  const onChooseFromDevice = () => {
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then(onUploadPic);
    } catch {
      dispatchError();
    }
  };

  const onTakePhoto = () => {
    try {
      ImagePicker.openCamera(imagePickerConfig as Options).then(onUploadPic);
    } catch {
      dispatchError();
    }
  };

  const onUploadFilePress = async () => {
    try {
      const response = await DocumentPicker.pickSingle({
        presentationStyle: 'fullScreen',
        type: Platform.select({
          ios: [types.csv, types.pdf],
          android: ['text/comma-separated-values', 'text/csv', types.pdf],
        }),
      });
      const file = {
        fileSource: response?.uri,
        contentType: String(response?.type),
      };
      onUploadDoc(file);
    } catch (error) {
      if (error instanceof Error && !error.message.includes('cancel')) {
        dispatchError();
      }
    }
  };

  const onBrowseCataloguePress = () => {
    try {
      dispatch(
        updateSelectedPrincipal({
          customerName: channel?.channelName || '',
          id: String(channel?.id),
          inviteId: channel?.customerId,
          principalWorkspaceId: channel?.sellerWorkspaceId || workspaceId,
          spaceName: channel?.channelName || '',
          workspaceId: String(channel?.workspaceId),
          profilePic: channel?.customerInfo?.profilePic,
          customerCode: channel?.customerInfo?.customerCode,
        }),
      );
      dispatch(updateIsDistributorFlow(true));
      onModalClose?.();
      setTimeout(() => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
        });
      }, 500);
    } catch {
      dispatchError();
    }
  };

  const createOrderActions = [
    {
      iconType: 'photo',
      text: Strings.CHOOSE_FROM_DEVICE,
      onPress: onChooseFromDevice,
      eventType: TrackEventType.SELECTS_CHOOSE_FROM_DEVICE,
      showLoader: false,
    },
    {
      iconType: 'camera',
      text: Strings.TAKE_PHOTO,
      onPress: onTakePhoto,
      eventType: TrackEventType.SELECTS_TAKE_PHOTO,
      showLoader: false,
    },
    {
      iconType: 'csv',
      text: Strings.UPLOAD_FILE,
      onPress: onUploadFilePress,
      eventType: TrackEventType.SELECTS_UPLOAD_CSV_FILE,
      showLoader: false,
    },
    {
      iconType: 'catalogue',
      text: Strings.BROWSE_CATALOGUE,
      onPress: () => {
        dispatch(updateIsDistributorFlow(true));
        dispatch(updatefromSellerAction(true));
        onBrowseCataloguePress();
      },
      eventType: TrackEventType.SELECTS_CATALOGUE_AND_ORDER,
      showLoader: false,
    },
  ];

  return { createOrderActions };
};
