import React, { Ref } from 'react';
import { TouchableOpacity, View, Text, Platform, Alert } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  BottomSheetModalWrapper,
  Encoding,
  ErrorVariants,
  SVGS,
  Strings,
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
import {
  PERMISSIONS,
  RESULTS,
  check,
  openSettings,
  request,
} from 'react-native-permissions';
import ReactNativeBlobUtil from 'react-native-blob-util';
import DocumentPicker from 'react-native-document-picker';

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
              // uploadInvoiceModalRef.current?.dismiss();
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
              showAlert('Document');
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
            //  showAlert('Document');
            onUploadDoc();
            break;
          default:
            break;
        }
      });
    };

    const onUploadDoc = React.useCallback(async () => {
      // uploadInvoiceModalRef.current?.close();
      try {
        const response = await DocumentPicker.pick({
          presentationStyle: 'fullScreen',
          type: [DocumentPicker.types.csv],
        });
        // console.log('response0--------->', response);
        const fileData = await ReactNativeBlobUtil.fs.readFile(
          response?.[0]?.uri,
          Encoding.BASE_64
        );

        console.log('fileData--------->', fileData);
        // onUpdateUploadedFiles({
        //   type: response?.[0]?.type,
        //   path: response?.[0]?.uri,
        //   size: response?.[0]?.size,
        //   name: response?.[0]?.name,
        //   file: fileData,
        // });
      } catch (err) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Something went wrong!',
            canDisplay: true,
            responseStatus: '',
          })
        );

        console.error(err);
      }
    }, []);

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
            onPress: () => {
              // uploadInvoiceModalRef.current?.dismiss();
            },
          },
        ],
        { cancelable: false }
      );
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
        onPress: () => {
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
