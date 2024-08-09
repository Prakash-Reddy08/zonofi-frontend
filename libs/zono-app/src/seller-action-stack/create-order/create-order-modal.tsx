import React, { Ref } from 'react';
import { TouchableOpacity, View, Text, Platform, Alert } from 'react-native';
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
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';
import DocumentPicker from 'react-native-document-picker';
import { v4 as uuidv4 } from 'uuid';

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

    const onCSVFilePRess = () => {
      check(
        Platform.OS === 'android'
          ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
          : PERMISSIONS.IOS.PHOTO_LIBRARY
      )
        .then((result) => {
          switch (result) {
            case RESULTS.UNAVAILABLE:
              Alert.alert('Feature is unavailable');
              break;
            case RESULTS.DENIED:
              requestDocumentPermission();
              break;
            case RESULTS.LIMITED:
              onUploadDoc();
              break;
            case RESULTS.GRANTED:
              onUploadDoc();
              break;
            case RESULTS.BLOCKED:
              break;
          }
        })
        .catch((error) => {
          console.log(error);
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
            onUploadDoc();
            break;
          case RESULTS.LIMITED:
            onUploadDoc();
            break;
          case RESULTS.BLOCKED:
            onUploadDoc();
            break;
          default:
            break;
        }
      });
    };

    const onUploadDoc = React.useCallback(async () => {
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

        UploadFileToBotApi(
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
    }, []);

    const onBrowseCataloguePress = () => {
      dispatch(updateIsDistributorFlow(true));
      dispatch(updatefromSellerAction(true));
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
    };

    const createOrderActions = [
      {
        icon: <SVGS.PhotoBlack />,
        text: 'Choose from device',
        onPress: () => {},
      },
      {
        icon: <SVGS.CameraBlack />,
        text: Strings.TAKE_PHOTO,
        onPress: () => {},
      },
      {
        icon: <SVGS.CSVfile />,
        text: 'Upload CSV File',
        onPress: onCSVFilePRess,
      },
      {
        icon: <SVGS.Catalogue />,
        text: 'Browse catalogue & order',
        onPress: onBrowseCataloguePress,
      },
    ];

    const uploadSuccess = () => {
      //@ts-ignore
      ref.current?.close();
    };

    const onUploadError = () => {
      //@ts-ignore
      ref.current?.close();
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: 'Something went wrong!',
          canDisplay: true,
          responseStatus: '',
        })
      );
    };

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
              <View>
                <TouchableOpacity
                  onPress={item.onPress}
                  key={index}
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
