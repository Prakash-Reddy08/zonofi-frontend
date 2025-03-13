import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, NativeModules } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AnimatedTextInput,
  AnimatedTextInputRef,
  DocumentView,
  Encoding,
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
  Text,
  InviteUserType,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import ImagePicker, {
  Image as CropRectImage,
  Options,
} from 'react-native-image-crop-picker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {
  DocumentMimeTypes,
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  useQrCodeWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isNull } from 'lodash';
import { UploadToS3, valueRequired } from '@zonofi/common';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SellerActionStackNavProps } from '@zonofi/zono-app';

const { QRCodeScanner } = NativeModules;

// Configuration object for ImagePicker
const imagePickerConfig = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: false,
  freeStyleCropEnabled: false,
  compressImageQuality: 0.6,
  mime: 'image/*',
  mediaType: 'photo',
};

export const PaymentAddQRScreen: React.FC<
  SellerActionStackNavProps<'PaymentAddQRScreen'>
> = ({ navigation, route }) => {
  const qrNameRef = useRef<AnimatedTextInputRef>(null);
  const uploadPaymentModalRef = useRef<BottomSheetModal>(null);
  const { data: editQrData } = route.params ?? {};

  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};

  const user = getUserData(store.getState());
  const { firstName: userName, inviteId } = user || {};
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile | null>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const [qrNameState, setQrNameState] = useState<string>('');
  const [qrNameErrorMessage, setqrNameErrorMessage] = useState('');
  const validationRules = [valueRequired];
  const [uploadDocument, uploadDocumentResponse] =
    useQrCodeWorkspaceDocumentsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [loader, setLoader] = useState(false);
  const [defaultState, setDefaultState] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();

  const handleGoBack = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN, {
      initialPage: 0,
    });
  };

  const errorToast = () => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: '',
      })
    );
  };

  useEffect(() => {
    return () => {
      ImagePicker.clean();
    };
  }, []);

  useEffect(() => {
    if (!isEmpty(editQrData)) {
      onUpdateUploadedFiles({
        type: 'image',
        path: editQrData?.file,
        name: editQrData?.filename,
        file: editQrData?.file,
      });
      setQrNameState(editQrData?.filename);
    }
  }, [editQrData]);

  const onUploadQrPress = () => {
    uploadPaymentModalRef.current?.present();
  };

  const onCloseUploadModal = () => {
    uploadPaymentModalRef.current?.close();
  };

  const onCameraOpen = () => {
    try {
      ImagePicker.openCamera(imagePickerConfig as Options).then(
        onUploadPic,
        onCloseUploadModal
      );
    } catch (error) {
      errorToast();
    }
  };

  const onGalleryOpen = () => {
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then(
        onUploadPic,
        onCloseUploadModal
      );
    } catch (error) {
      errorToast();
    }
  };

  const onUploadPic = async (media: CropRectImage) => {
    uploadPaymentModalRef.current?.close();
    const fileData = await ReactNativeBlobUtil.fs.readFile(
      media?.path,
      Encoding.BASE_64
    );
    const imagePath = media.path.replace('file://', '');
    QRCodeScanner.detectQRCodeInImagePath(
      imagePath,
      (error: string, hasQRCode: boolean) => {
        if (hasQRCode) {
          onUpdateUploadedFiles({
            type: media?.mime as string,
            path: media?.path as string,
            name: media?.filename as string,
            size: media?.size,
            file: fileData,
          });
        } else {
          dispatch(
            showToast({
              canDisplay: true,
              message: Strings.ERROR_DECODING_QR,
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
        }
      }
    );
  };

  const onUpdateUploadedFiles = (newFile: UploadFile) => {
    //@ts-ignore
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

  const onAddQrPress = () => {
    setLoader(true);
    uploadDocument({
      workspaceId: workspaceId,
      documentType: 'payment',
      entityId: qrNameState,
      mimeType: uploadedFiles?.type,
      subType: 'qr_code',
      userName: userName,
      defaultQr: defaultState ? 'true' : 'false',
      ...(loggedInUserType !== InviteUserType.PRINCIPAL
        ? { teamMemberId: inviteId }
        : {}),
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
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
      setLoader(false);
    }
  }, [uploadDocumentResponse]);

  const onUploadFile = async (presignedUrl: string) => {
    const uploadFile = {
      type: uploadedFiles?.type as string,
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
              {!isEmpty(uploadedFiles) && !isNull(uploadedFiles) ? (
                <DocumentView
                  item={uploadedFiles}
                  onCrossPress={() => setUploadedFiles(null)}
                  needViewComponent={false}
                  imageWidth={ACTUAL_WIDTH * 0.55}
                  imageHeight={ACTUAL_HEIGHT * 0.25}
                  resizeMode="cover"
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
        onDocumentOpen={onGalleryOpen}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
      />
    </View>
  );
};
