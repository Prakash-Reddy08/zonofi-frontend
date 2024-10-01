import React, { Ref, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ErrorVariants,
  SVGS,
  Strings,
  ThreadActionModal,
  UploadFileToBotApi,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import {
  dispatch,
  getCurrentChannel,
  getUserData,
  showToast,
  updateIsDistributorFlow,
  updateSelectedPrincipal,
  updatefromSellerAction,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import { v4 as uuidv4 } from 'uuid';
import ImagePicker, { Options } from 'react-native-image-crop-picker';

interface CreateOrderModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  onClose: () => void;
}

// Configuration object for ImagePicker
const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.5,
};

export const CreateOrderModal = React.forwardRef(
  (props: CreateOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const [loading, setloading] = useState(false);
    const navigation = useNavigation();
    const channel = useAppSelector(getCurrentChannel);
    const userDetails = useAppSelector(getUserData);

    const onModalClose = () => {
      setloading(false);
      //@ts-ignore
      ref.current?.close();
    };

    const onCSVFilePRess = async () => {
      setloading(true);
      try {
        const response = await DocumentPicker.pickSingle({
          presentationStyle: 'fullScreen',
          type: ['text/comma-separated-values', 'text/csv'],
        });
        const file = {
          fileSource: response.uri,
          contentType: response.type,
        };
        const activity = {
          type: 'create',
          intent: 'order',
          conversation: { id: uuidv4() },
          channelId: channel?.id,
          inviteId: channel?.customerId,
          workspaceId: channel?.workspaceId,
          sellerInviteId: userDetails?.inviteId,
        };
        onUploadDoc(file, activity);
      } catch (error) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Something went wrong!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    };

    const onUploadDoc = async (
      file: { fileSource: string; contentType: string },
      activity: Record<string, unknown>
    ) => {
      try {
        await UploadFileToBotApi(
          channel?.sellerWorkspaceId || channel?.workspaceId,
          file,
          activity,
          uploadSuccess,
          onUploadError
        );
      } catch (err) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Something went wrong!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    };

    const uploadSuccess = (successRes: any) => {
      onModalClose();
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          fromCreateOrder: true,
          orderId: successRes?.id,
          customerId: successRes?.customerId,
        },
      });
    };

    const onUploadError = (error: any) => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: 'Something went wrong!',
          canDisplay: true,
          responseStatus: '',
        })
      );
      onModalClose();
    };

    const onBrowseCataloguePress = () => {
      try {
        dispatch(
          updateSelectedPrincipal({
            customerName: channel?.customerName,
            id: channel.id,
            inviteId: channel.customerId,
            principalWorkspaceId: channel.sellerWorkspaceId,
            spaceName: channel?.companyName,
            workspaceId: channel.workspaceId,
            profilePic: channel?.customerInfo?.profilePic,
            customerCode: channel?.customerInfo?.customerCode,
          })
        );
        onModalClose();
        setTimeout(() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        }, 500);
      } catch (error) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Something went wrong!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    };

    const onChooseFromDevice = async () => {
      try {
        ImagePicker.openPicker(imagePickerConfig as Options).then(onUploadPic);
      } catch (error) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Something went wrong!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    };

    const onTakePhoto = () => {
      try {
        ImagePicker.openCamera(imagePickerConfig as Options).then(onUploadPic);
      } catch (error) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Something went wrong!',
            canDisplay: true,
            responseStatus: '',
          })
        );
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

    const createOrderActions = [
      {
        icon: <SVGS.PhotoBlack />,
        text: Strings.CHOOSE_FROM_DEVICE,
        onPress: onChooseFromDevice,
        showLoader: false,
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: onTakePhoto,
        showLoader: false,
      },
      {
        icon: <SVGS.CSVfile />,
        text: Strings.UPLOAD_CSV,
        onPress: onCSVFilePRess,
        showLoader: loading,
      },
      {
        icon: <SVGS.Catalogue />,
        text: Strings.BROWSE_CATALOGUE,
        onPress: () => {
          dispatch(updateIsDistributorFlow(true));
          dispatch(updatefromSellerAction(true));
          onBrowseCataloguePress();
        },
        showLoader: false,
      },
    ];

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={() => {
          setloading(false), onClose?.();
        }}
        onLeftTextPress={onClose}
        tittleText={Strings.CREATE_ORDER}
        threadActionData={createOrderActions}
      />
    );
  }
);
