import React, { Ref, useEffect, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ErrorVariants,
  TrackEventType,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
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
import { Strings, ZONOAPPROUTES } from '../../constants';
import { UploadFileToBotApi } from '../../helpers';
import { SVGS } from '../../assets';
import { ThreadActionModal } from '../../threads-stack';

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
    const [loading, setloading] = useState(false);
    const navigation = useNavigation();
    const channel = useAppSelector(getCurrentChannel);
    const workspacedId = useAppSelector(getWorkspaceId);
    const userDetails = useAppSelector(getUserData);

    useEffect(() => {
      return () => {
        ImagePicker.clean();
      };
    }, []);

    const onModalClose = () => {
      setloading(false);
      //@ts-ignore
      ref.current?.close();
    };

    const dispatchError = () => {
      setloading(false);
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

    const onCSVFilePRess = async () => {
      setloading(true);
      try {
        const response = await DocumentPicker.pickSingle({
          presentationStyle: 'fullScreen',
          type: ['text/comma-separated-values', 'text/csv'],
        });
        const file = {
          fileSource: response?.uri,
          contentType: String(response?.type),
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
        dispatchError();
      }
    };

    const onUploadDoc = async (
      file: { fileSource: string; contentType: string },
      activity: Record<string, unknown>
    ) => {
      try {
        await UploadFileToBotApi(
          String(channel?.sellerWorkspaceId) || String(channel?.workspaceId),
          file,
          activity,
          uploadSuccess,
          onUploadError
        );
        setloading(false);
      } catch (err) {
        dispatchError();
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
      dispatchError();
      onModalClose();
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

    const createOrderActions = [
      {
        icon: <SVGS.PhotoBlack />,
        text: Strings.CHOOSE_FROM_DEVICE,
        onPress: onChooseFromDevice,
        eventType: TrackEventType.SELECTS_CHOOSE_FROM_DEVICE,
        showLoader: false,
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: onTakePhoto,
        eventType: TrackEventType.SELECTS_TAKE_PHOTO,
        showLoader: false,
      },
      {
        icon: <SVGS.CSVfile />,
        text: Strings.UPLOAD_CSV,
        onPress: onCSVFilePRess,
        eventType: TrackEventType.SELECTS_UPLOAD_CSV_FILE,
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
        eventType: TrackEventType.SELECTS_CATALOGUE_AND_ORDER,
        showLoader: false,
      },
    ];

    return (
      <ThreadActionModal
        ref={ref}
        onBackdropPress={() => {
          setloading(false);
          onClose?.();
        }}
        onLeftTextPress={() => {
          setloading(false);
          onClose?.();
        }}
        tittleText={Strings.CREATE_ORDER}
        threadActionData={createOrderActions}
      />
    );
  }
);
