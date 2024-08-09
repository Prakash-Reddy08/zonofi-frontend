import React, { Ref } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
} from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  ErrorVariants,
  SVGS,
  Strings,
  UploadFileToBotApi,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import Divider from '../../common/divider';
import {
  dispatch,
  getCurrentChannel,
  showToast,
  updateIsDistributorFlow,
  updateSelectedPrincipal,
  updatefromSellerAction,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import { v4 as uuidv4 } from 'uuid';
import ImagePicker from 'react-native-image-crop-picker';

interface CreateOrderModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  onClose: () => void;
}

export const CreateOrderModal = React.forwardRef(
  (props: CreateOrderModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const navigation = useNavigation();
    const channel = useAppSelector(getCurrentChannel);

    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onModalClose = () => {
      //@ts-ignore
      ref.current?.close();
    };

    const errorToast = () => {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: 'Something went wrong!',
          canDisplay: true,
          responseStatus: '',
        })
      );
    };

    const onCSVFilePRess = async () => {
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
        };

        onUploadDoc(file, activity);
      } catch (error) {
        errorToast();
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
        errorToast();
      }
    };

    const onBrowseCataloguePress = () => {
      try {
        dispatch(
          updateSelectedPrincipal({
            customerName: '',
            id: channel.id,
            inviteId: channel.customerId,
            principalWorkspaceId: channel.sellerWorkspaceId,
            spaceName: '',
            workspaceId: channel.workspaceId,
            profilePic: '',
            customerCode: '',
          })
        );
        //@ts-ignore
        ref.current?.dismiss();
        setTimeout(() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        }, 500);
      } catch (error) {
        errorToast();
      }
    };

    const uploadSuccess = () => {
      onModalClose();
    };

    const onUploadError = () => {
      onModalClose();
      errorToast();
    };

    const onChooseFromDevice = async () => {
      onModalClose();
      try {
        ImagePicker.openPicker({
          mediaType: 'photo',
          cropping: true,
          freeStyleCropEnabled: true,
        }).then(onUploadPic);
      } catch (error) {
        errorToast();
      }
    };

    const onTakePhoto = () => {
      onModalClose();
      try {
        ImagePicker.openCamera({
          mediaType: 'photo',
          cropping: true,
          freeStyleCropEnabled: true,
        }).then(onUploadPic);
      } catch (error) {
        errorToast();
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
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: onTakePhoto,
      },
      {
        icon: <SVGS.CSVfile />,
        text: Strings.UPLOAD_CSV,
        onPress: onCSVFilePRess,
      },
      {
        icon: <SVGS.Catalogue />,
        text: Strings.BROWSE_CATALOGUE,
        onPress: () => {
          dispatch(updateIsDistributorFlow(true));
          dispatch(updatefromSellerAction(true));
          onBrowseCataloguePress();
        },
      },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        enableDynamicSizing
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.pH16, globalStyles.mB16]}>
            <TouchableOpacity onPress={onClose}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.alignSelfFlexStart,
                  globalStyles.pH10,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <View style={[globalStyles.centerItem]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.CREATE_ORDER}
              </Text>
            </View>
          </View>

          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              globalStyles.mH20,
              globalStyles.mB20,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {createOrderActions.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  onPress={item.onPress}
                  style={[
                    globalStyles.p16,
                    globalStyles.flexRow,
                    globalStyles.gap12,
                    globalStyles.alignItemsCenter,
                  ]}
                >
                  {item.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {item.text}
                  </Text>
                </TouchableOpacity>
                {index !== createOrderActions.length - 1 && (
                  <Divider style={[globalStyles.divider]} />
                )}
              </View>
            ))}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
