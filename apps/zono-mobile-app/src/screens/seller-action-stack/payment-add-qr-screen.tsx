import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  Alert,
  NativeModules,
} from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AnimatedTextInput,
  AnimatedTextInputRef,
  DocumentView,
  Encoding,
  ErrorVariants,
  GradientButton,
  PaymentDetailSection,
  Strings,
  TopHeader,
  UploadFile,
  UploadMediaModal,
  ZONOAPPROUTES,
  colors,
  getFileSize,
  globalStyles,
  valueRequired,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  PERMISSIONS,
  RESULTS,
  check,
  openSettings,
  request,
} from 'react-native-permissions';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {
  DocumentMimeTypes,
  dispatch,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import DocumentPicker, { types } from 'react-native-document-picker';
import { isEmpty } from 'lodash';
import { UploadToS3 } from '@zonofi/common';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
const { QRCodeDecoder } = NativeModules;

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: false,
  freeStyleCropEnabled: true,
};

const decodeQRCode = (base64Image: any) => {
  return new Promise((resolve, reject) => {
    QRCodeDecoder.decodeQRCodeFromBase64(
      base64Image,
      (result: any) => resolve(result),
      (error: any) => reject(error)
    );
  });
};

export const PaymentAddQRScreen: React.FC<
  SellerActionStackNavProps<'PaymentAddQRScreen'>
> = ({ navigation, route }) => {
  const qrNameRef = useRef<AnimatedTextInputRef>(null);
  const uploadPaymentModalRef = useRef<BottomSheetModal>(null);
  const { channelName, data } = route.params;
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile | null>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const [qrNameState, setQrNameState] = useState<string>('');
  const [qrNameErrorMessage, setqrNameErrorMessage] = useState('');
  const validationRules = [valueRequired];
  const [uploadDocument, uploadDocumentResponse] =
    useUploadWorkspaceDocumentsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [loader, setLoader] = useState(false);
  const [defaultState, setDefaultState] = useState(false);

  const handleGoBack = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN, {
      initialPage: 0,
    });
  };

  useEffect(() => {
    if (!isEmpty(data)) {
      onUpdateUploadedFiles({
        type: 'image',
        path: data?.file,
        name: data?.filename,
        file: data?.file,
      });
      setQrNameState(data?.filename);
    }
  }, [data]);

  const onUploadQrPress = () => {
    uploadPaymentModalRef.current?.present();
  };

  const onCloseUploadModal = () => {
    uploadPaymentModalRef.current?.close();
  };

  const onCameraOpen = () => {
    check(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA)
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadPaymentModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestCameraPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseUploadModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseUploadModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Camera');
            break;
        }
      })
      .catch((error) => {
        console.log(error);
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
            uploadPaymentModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestGalleryPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseUploadModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseUploadModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Gallery');
            break;
        }
      })
      .catch((error) => {
        console.log(error);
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
            uploadPaymentModalRef.current?.dismiss();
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

  const requestCameraPermission = () => {
    request(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseUploadModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseUploadModal
          );
          break;
        case RESULTS.BLOCKED:
          showAlert('Camera');
          break;
        default:
          uploadPaymentModalRef.current?.dismiss();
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
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadModal
          );
          break;
        case RESULTS.BLOCKED:
          // showAlert('Gallery');
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadModal
          );
          break;
        default:
          uploadPaymentModalRef.current?.dismiss();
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
          onUploadDoc();
          break;
        case RESULTS.LIMITED:
          onUploadDoc();
          break;
        case RESULTS.BLOCKED:
          // showAlert('Document');
          onUploadDoc();
          break;
        default:
          uploadPaymentModalRef.current?.dismiss();
          break;
      }
    });
  };

  const onUploadPic = async (media: CropRectImage) => {
    uploadPaymentModalRef.current?.close();
    const fileData = await ReactNativeBlobUtil.fs.readFile(
      media?.path,
      Encoding.BASE_64
    );

    decodeQRCode(fileData)
      .then((response) => {
        if (response) {
          onUpdateUploadedFiles({
            type: media?.mime,
            path: media?.path,
            name: media?.filename,
            size: media?.size,
            file: fileData,
          });
        }
      })
      .catch((error) => {
        dispatch(
          showToast({
            canDisplay: true,
            message: String(error),
            responseStatus: 'Error',
            type: ErrorVariants.DANGER,
          })
        );
      });
  };

  const onUploadDoc = async () => {
    uploadPaymentModalRef.current?.close();

    const media = await DocumentPicker.pick({
      presentationStyle: 'fullScreen',
      type: [types.images],
    });

    const fileData = await ReactNativeBlobUtil.fs.readFile(
      media?.[0]?.uri,
      Encoding.BASE_64
    );

    decodeQRCode(fileData)
      .then((response) => {
        if (response) {
          onUpdateUploadedFiles({
            type: media?.[0]?.type,
            path: media?.[0]?.uri,
            size: media?.[0]?.size,
            name: media?.[0]?.name,
            file: fileData,
          });
        }
      })
      .catch((error) => {
        dispatch(
          showToast({
            canDisplay: true,
            message: String(error),
            responseStatus: 'Error',
            type: ErrorVariants.DANGER,
          })
        );
      });
  };

  const onUpdateUploadedFiles = (newFile: UploadFile) => {
    const fileSize = getFileSize(newFile?.size);
    if (fileSize?.size > 5 && fileSize?.unit === 'mb') {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.FILE_SIZE_EXCEEDED_ERROR,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
      return;
    }

    if (
      !newFile?.type?.startsWith('image') &&
      !Object.values(DocumentMimeTypes).includes(
        newFile?.type as DocumentMimeTypes
      )
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.INVALID_FILE_FORMAT_ERROR,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
      return;
    }
    setUploadedFiles(newFile);
  };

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
            uploadPaymentModalRef.current?.dismiss();
          },
        },
      ],
      { cancelable: false }
    );
  };

  const onAddQrPress = () => {
    setLoader(true);
    uploadDocument({
      workspaceId: workspaceId,
      documentType: 'payment',
      entityId: qrNameState,
      mimeType: uploadedFiles?.type,
      subType: 'qr_code',
    });
  };

  useEffect(() => {
    if (uploadDocumentResponse.isSuccess) {
      const { presignedUrl } = uploadDocumentResponse.data;
      onUploadFile(presignedUrl);
    } else if (uploadDocumentResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong',
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
      setLoader(false);
    }
  }, [uploadDocumentResponse]);

  const onUploadFile = async (presignedUrl: string) => {
    const uploadFile = {
      type: uploadedFiles?.type,
      uri: uploadedFiles?.file as unknown as string,
    };

    await UploadToS3(presignedUrl, uploadFile);
    navigation.navigate(ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN, {
      initialPage: 0,
    });
    setLoader(false);
  };

  const onDefaultPress = () => {
    setDefaultState(!defaultState);
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.ADD_NEW_QR}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.PAYMENT_REQUEST} / ${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
      >
        <View style={[globalStyles.p16]}>
          <PaymentDetailSection
            title={Strings.PAYMENT_DETAILS}
            subtitle={Strings.PAYMENT_DETAILS_SUB_TEXT}
          />
          <View
            style={[
              globalStyles.p16,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <TouchableOpacity
              onPress={onUploadQrPress}
              activeOpacity={0.7}
              style={[
                globalStyles.borderRd12,
                globalStyles.alignItemsCenter,
                globalStyles.mB20,
                globalStyles.pV42,
                {
                  backgroundColor: colors['lightTheme'].cerulean,
                },
              ]}
              disabled={!isEmpty(uploadedFiles)}
            >
              {!isEmpty(uploadedFiles) ? (
                <DocumentView
                  item={uploadedFiles}
                  onCrossPress={() => setUploadedFiles(null)}
                  needViewComponent={false}
                  imageWidth={ACTUAL_WIDTH * 0.55}
                  imageHeight={ACTUAL_HEIGHT * 0.25}
                />
              ) : (
                <>
                  <Icon
                    type={'ionicon'}
                    name={'cloud-upload-outline'}
                    size={30}
                    color={colors['lightTheme'].blueRibbon}
                  />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      globalStyles.mT5,
                      {
                        color: colors['lightTheme'].blueRibbon,
                      },
                    ]}
                  >
                    {Strings.UPLOAD_QR_IMAGE}
                  </Text>
                </>
              )}
            </TouchableOpacity>

            <AnimatedTextInput
              ref={qrNameRef}
              value={qrNameState}
              label={` ${Strings.QR_NAME} `}
              onChangeText={(text) => {
                setQrNameState(text);
                text && setqrNameErrorMessage('');
              }}
              maxLength={32}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB20,
                globalStyles.alignSelfCenter,
              ]}
              textInputheight={50}
              validationRules={validationRules}
              requireCount
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].textSecondary}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
            />
            {qrNameErrorMessage && (
              <Text
                style={[
                  { color: colors['lightTheme'].danger },
                  globalStyles.ttHovesMedium14,
                ]}
              >
                {qrNameErrorMessage}
              </Text>
            )}

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onDefaultPress}
              style={[globalStyles.flexRowAlCenter, globalStyles.mB20]}
            >
              <Icon
                type={'material-community'}
                size={20}
                color={colors['lightTheme'].black}
                name={
                  defaultState ? 'checkbox-marked' : 'checkbox-blank-outline'
                }
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL8,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                  },
                ]}
              >
                {Strings.MARK_AS_DEFAULT_QR}
              </Text>
            </TouchableOpacity>
            <GradientButton
              onPress={onAddQrPress}
              text={Strings.ADD}
              gradientColor={Object.values(
                colors['lightTheme'].secondaryGradient
              )}
              disabled={isEmpty(qrNameState) || isEmpty(uploadedFiles)}
              isLoading={loader}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <UploadMediaModal
        ref={uploadPaymentModalRef}
        onDocumentOpen={onDocumentOpen}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
      />
    </View>
  );
};
