import React, { Ref } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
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
import { useNavigation } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { SVGS } from '../../assets';
import { ThreadActionModal } from '../../threads-stack';
import { colors } from '../../styles';

interface CreateOrderModalProps {
  onClose: () => void;
}

// Configuration object for ImagePicker
const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const CreateOrderModal = React.forwardRef(
  (props: CreateOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const navigation = useNavigation();
    const channel = useAppSelector(getCurrentChannel);
    const workspacedId = useAppSelector(getWorkspaceId);

    const onModalClose = () => {
      //@ts-ignore
      ref.current?.close();
    };

    const dispatchError = () => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
      return;
    };

    const onBrowseCataloguePress = () => {
      try {
        dispatch(
          updateSelectedPrincipal({
            customerName: String(channel?.customerName),
            id: String(channel?.id),
            inviteId: channel?.customerId,
            principalWorkspaceId: channel?.sellerWorkspaceId || workspacedId,
            spaceName: channel?.companyName,
            workspaceId: String(channel?.workspaceId),
            profilePic: channel?.customerInfo?.profilePic,
            customerCode: channel?.customerInfo?.customerCode,
          })
        );
        dispatch(updateIsDistributorFlow(true));
        onModalClose();
        setTimeout(() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        }, 500);
      } catch (error) {
        dispatchError();
      }
    };

    const onChooseFromDevice = async () => {
      try {
        ImagePicker.openPicker(imagePickerConfig as Options).then(onUploadPic);
      } catch (error) {
        dispatchError();
      }
    };

    const onTakePhoto = () => {
      try {
        ImagePicker.openCamera(imagePickerConfig as Options).then(onUploadPic);
      } catch (error) {
        dispatchError();
      }
    };

    const onUploadPic = async (media: { path: string; mime: string }) => {
      onModalClose();
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.ORDER_PROCESS_SCREEN,
        params: {
          fileSource: media?.path,
          contentType: media?.mime,
        },
      });
    };

    const onUploadFilePress = async () => {
      try {
        const response = await DocumentPicker.pickSingle({
          presentationStyle: 'fullScreen',
          type: ['text/comma-separated-values', 'text/csv', 'application/pdf'],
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

    const onUploadDoc = (file: { fileSource: string; contentType: string }) => {
      onModalClose();
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.ORDER_PROCESS_SCREEN,
        params: {
          fileSource: file?.fileSource,
          contentType: file?.contentType,
        },
      });
    };

    const createOrderActions = [
      {
        icon: <SVGS.PhotoBlack fill={colors['lightTheme'].black} />,
        text: Strings.CHOOSE_FROM_DEVICE,
        onPress: onChooseFromDevice,
        eventType: TrackEventType.SELECTS_CHOOSE_FROM_DEVICE,
        showLoader: false,
      },
      {
        icon: <SVGS.CameraBlack fill={colors['lightTheme'].black} />,
        text: Strings.TAKE_PHOTO,
        onPress: onTakePhoto,
        eventType: TrackEventType.SELECTS_TAKE_PHOTO,
        showLoader: false,
      },
      {
        icon: <SVGS.CSVfile fill={colors['lightTheme'].black} />,
        text: Strings.UPLOAD_FILE,
        onPress: onUploadFilePress,
        eventType: TrackEventType.SELECTS_UPLOAD_CSV_FILE,
        showLoader: false,
      },
      {
        icon: <SVGS.Catalogue fill={colors['lightTheme'].black} />,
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

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={() => {
          onClose?.();
        }}
        onLeftTextPress={() => {
          onClose?.();
        }}
        tittleText={Strings.CREATE_ORDER}
        threadActionData={createOrderActions}
      />
    );
  }
);
