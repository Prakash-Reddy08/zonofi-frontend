import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AnimatedTextInput,
  BottomSheetModalWrapper,
  Encoding,
  InputKeyboardType,
  SVGS,
  Strings,
  Toast,
  TopHeader,
  colors,
  globalStyles,
  onlyDigits,
  valueRequired,
} from '@zonofi/zono-app';
import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { DatePickerInput } from 'react-native-paper-dates';
import { SellerActionStackNavProps } from '../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper';
import {
  PERMISSIONS,
  RESULTS,
  check,
  openSettings,
  request,
} from 'react-native-permissions';
import { Platform } from 'react-native';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import DocumentPicker from 'react-native-document-picker';
import { Image } from 'react-native';
import { isEmpty, isUndefined } from 'lodash';
import {
  DocumentMimeTypes,
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateInvoiceMutation,
  useLazyGetInvoiceParsedDataQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/common';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { v4 as uuidv4 } from 'uuid';
import { ActivityIndicator } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
import { titleTruncate } from '@zonofi/common';

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: false,
  freeStyleCropEnabled: true,
};
interface File {
  type: string;
  path: string;
  size: number;
  name: string;
  file: Blob;
}

const getFileExtension = (fileType: string) => {
  switch (fileType) {
    case DocumentMimeTypes.CSV:
      return 'csv';
    case DocumentMimeTypes.JPEG:
      return 'jpeg';
    case DocumentMimeTypes.PDF:
      return 'pdf';
    case DocumentMimeTypes.PNG:
      return 'png';
    case DocumentMimeTypes.TXT:
      return 'txt';
    case DocumentMimeTypes.XLS:
      return 'xls';
    case DocumentMimeTypes.XLSX:
      return 'xlsx';
    default:
      return fileType;
  }
};

const getDocType = (type: string) => {
  switch (type) {
    case 'csv':
      <Icon
        name={'file-csv'}
        type={'font-awesome5'}
        size={40}
        color={colors['lightTheme'].limeGreen}
      />;
    case 'xlsx':
      return <SVGS.XlsFile />;
    case 'pdf':
      return <SVGS.PdfFile />;
    case 'txt':
      return <SVGS.TextFile />;
    default:
      return <SVGS.UnknownFile />;
  }
};

export const getFileSize = (bytes: number) => {
  if (bytes < 1024) {
    return { size: bytes, unit: 'bytes' };
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return { size: Math.round(kb * 100) / 100, unit: 'kb' };
  }
  const mb = kb / 1024;
  return { size: Math.round(mb * 100) / 100, unit: 'mb' };
};

const DocumentView: React.FC<{ item: File }> = ({ item }) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.borderWidth1,
        globalStyles.borderRd12,
        {
          borderColor: colors['lightTheme'].textSecondaryGRey,
          // minWidth: 140,
        },
      ]}
    >
      {item?.type?.includes('image') && (
        <Image
          source={{ uri: item.path }}
          style={[
            globalStyles.borderRdTop12,
            {
              width: ACTUAL_WIDTH * 0.38,
              height: ACTUAL_HEIGHT * 0.14,
            },
          ]}
          resizeMode="stretch"
        />
      )}
      {!item?.type?.includes('image') && (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.pH26,
            globalStyles.pV42,
          ]}
        >
          {getDocType(getFileExtension(item.type))}
        </View>
      )}
      <View
        style={[
          globalStyles.p8,
          globalStyles.borderRdBottom12,
          {
            backgroundColor: colors['lightTheme'].textSecondaryGRey,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium8,
            { color: colors['lightTheme'].black },
          ]}
        >
          {`${titleTruncate(item.name, 20)}.${getFileExtension(item.type)}`}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium8,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.VIEW}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
interface IInvoiceDetails {
  orderNumber: string;
  invoiceNumber: string;
  invoiceAmount: string;
  invoiceDate: Date;
  dueDate: Date;
  note: string;
}
const initialInvoiceDetails: IInvoiceDetails = {
  orderNumber: '',
  invoiceNumber: '',
  invoiceAmount: undefined,
  invoiceDate: new Date(),
  dueDate: new Date(),
  note: '',
};
export const UploadInvoiceScreen: React.FC<
  SellerActionStackNavProps<'UploadInvoiceScreen'>
> = ({ navigation, route }) => {
  const uploadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([]);
  const [invoiceDetails, setInvoiceDetails] = React.useState<IInvoiceDetails>(
    initialInvoiceDetails
  );
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();
  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const onUpdateInvoiceDetails = React.useCallback((key, value) => {
    setInvoiceDetails((prev) => ({ ...prev, [key]: value }));
  }, []);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const isDisableSubmit = React.useMemo(
    () =>
      isEmpty(invoiceDetails.invoiceNumber) ||
      isEmpty(invoiceDetails.invoiceAmount) ||
      !Boolean(invoiceDetails.invoiceDate) ||
      isEmpty(uploadedFiles),
    [uploadedFiles, invoiceDetails]
  );

  const onUpdateUploadedFiles = (newFile: File) => {
    const fileSize = getFileSize(newFile?.size);
    if (fileSize?.size > 5 && fileSize?.unit === 'mb') {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.FILE_SIZE_EXCEEDED_ERROR,
          responseStatus: 'Error',
          type: ErrorVariants.SUCCESS,
        })
      );
      return;
    }

    if (
      !newFile?.type?.startsWith('image') ||
      !Object.values(DocumentMimeTypes).includes(
        newFile?.type as DocumentMimeTypes
      )
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.INVALID_FILE_FORMAT_ERROR,
          responseStatus: 'Error',
          type: ErrorVariants.SUCCESS,
        })
      );
      return;
    }
    setUploadedFiles((prev) => [...prev, newFile]);
  };

  const onOpenUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.present();
  };
  const onCloseUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.close();
    uploadInvoiceModalRef.current?.dismiss();
  };

  const snapPoints = React.useMemo(() => ['31%'], []);
  const isLoading = React.useMemo(() => {
    return createInvoiceResponse?.isLoading;
  }, [createInvoiceResponse]);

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
            uploadInvoiceModalRef.current?.dismiss();
          },
        },
      ],
      { cancelable: false }
    );
  };
  const onUploadPic = async (media: CropRectImage) => {
    onCloseUploadInvoiceModal();
    const fileData = await ReactNativeBlobUtil.fs.readFile(
      media?.path,
      Encoding.BASE_64
    );
    onUpdateUploadedFiles({
      type: media?.mime,
      path: media?.path,
      name: media?.filename,
      size: media?.size,
      file: fileData,
    });
  };
  const requestCameraPermission = () => {
    request(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.BLOCKED:
          showAlert('Camera');
          break;
        default:
          uploadInvoiceModalRef.current?.dismiss();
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
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.BLOCKED:
          // showAlert('Gallery');
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        default:
          uploadInvoiceModalRef.current?.dismiss();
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
          handleDocumentSelection();
          break;
        case RESULTS.LIMITED:
          handleDocumentSelection();
          break;
        case RESULTS.BLOCKED:
          //  showAlert('Document');
          handleDocumentSelection();
          break;
        default:
          uploadInvoiceModalRef.current?.dismiss();
          break;
      }
    });
  };
  const onCameraOpen = () => {
    check(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA)
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadInvoiceModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestCameraPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Camera');
            break;
        }
      })
      .catch((error) => {});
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
            uploadInvoiceModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestGalleryPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Gallery');
            break;
        }
      })
      .catch((error) => {});
  };
  const handleDocumentSelection = React.useCallback(async () => {
    uploadInvoiceModalRef.current?.close();
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
      });
      const fileData = await ReactNativeBlobUtil.fs.readFile(
        response?.[0]?.uri,
        Encoding.BASE_64
      );
      onUpdateUploadedFiles({
        type: response?.[0]?.type,
        path: response?.[0]?.uri,
        size: response?.[0]?.size,
        name: response?.[0]?.name,
        file: fileData,
      });
    } catch (err) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: 'Something went wrong!',
          canDisplay: true,
          responseStatus: '',
        })
      );

      console.warn(err);
    }
  }, []);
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
            uploadInvoiceModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestDocumentPermission();
            break;
          case RESULTS.LIMITED:
            handleDocumentSelection();
            break;
          case RESULTS.GRANTED:
            handleDocumentSelection();
            break;
          case RESULTS.BLOCKED:
            showAlert('Document');
            break;
        }
      })
      .catch((error) => {});
  };
  const onUploadInvoicePress = () => {
    createInvoice({
      workspaceId: workspaceId,
      invoiceAmount: Number(invoiceDetails?.invoiceAmount),
      invoiceDate: invoiceDetails?.invoiceDate?.toISOString(),
      dueDate: invoiceDetails?.dueDate?.toISOString(),
      docNumber: invoiceDetails?.invoiceNumber,
      inviteId:
        selectedPrincipal.inviteId ||
        route.params?.customerId ||
        currentChannel?.customerId,
      description: invoiceDetails?.note,
      orderIds: route.params?.orderId ? [Number(route.params?.orderId)] : [],
      dontPublishEvent: true,
      docs: '',
    });
  };

  const UploadInvoiceFileBtn = () => (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.flexWrap,
        globalStyles.gap12,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={onOpenUploadInvoiceModal}
        style={[
          globalStyles.alCentJcCenter,
          globalStyles.pH26,
          globalStyles.pV42,
          globalStyles.borderRd12,
          globalStyles.gap12,
          {
            backgroundColor: colors['lightTheme'].cerulean,
          },
        ]}
      >
        <Icon
          name="cloud-upload-outline"
          type="ionicon"
          size={32}
          color={colors['lightTheme'].brandiesBlue}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.UPLOAD_INVOICE}
        </Text>
      </TouchableOpacity>
      {uploadedFiles.map((item, index) => (
        <DocumentView item={item} key={index} />
      ))}
    </View>
  );

  const sections = React.useMemo(
    () => [
      {
        name: Strings.INVOICE_DOCUMENT.toUpperCase(),
        element: <UploadInvoiceFileBtn />,
      },
      {
        name: Strings.INVOICE_DETAILS.toUpperCase(),
        element: (
          <InvoiceDetails
            invoiceDetails={invoiceDetails}
            onUpdateInvoiceDetails={onUpdateInvoiceDetails}
            isLoading={
              invoiceParsedDataResponse?.isFetching ||
              invoiceParsedDataResponse?.isLoading
            }
            isShowOrderInput={
              Boolean(route.params?.orderNumber) &&
              Boolean(route.params?.orderId)
            }
          />
        ),
      },
    ],
    [invoiceDetails, uploadedFiles, invoiceParsedDataResponse]
  );

  const uploadActions = [
    {
      icon: <SVGS.UploadBlack />,
      text: Strings.UPLOAD_FILE,
      onPress: onDocumentOpen,
    },
    {
      icon: <SVGS.CameraBlack />,
      text: Strings.TAKE_PHOTO,
      onPress: onCameraOpen,
    },
    {
      icon: <SVGS.PhotoBlack />,
      text: Strings.CHOOSE_FROM_PHOTOS,
      onPress: onGalleryOpen,
    },
  ];

  const uploadFilesToS3 = async (invoiceId: string) => {
    let errorOccured = false;
    let presignedUrls: string[] = [];
    const uploadPromises = uploadedFiles.map(async (item, index) => {
      const response = await uploadDocument({
        workspaceId: workspaceId,
        documentType: 'invoice',
        entityId: invoiceId,
        mimeType: item?.type,
        subType: 'invoice_copy',
        sequenceNo: (index + 1).toString(),
      }).unwrap();

      if (response?.presignedUrl) {
        const presignedUrl = response.presignedUrl;
        presignedUrls.push(presignedUrl);

        try {
          await UploadToS3(presignedUrl, {
            uri: item.path?.toString(),
            type: item?.type,
          });
        } catch (e) {
          console.log('error', e);
          errorOccured = true;
        }
      }
    });

    await Promise.all(uploadPromises);

    createInvoice({
      workspaceId: workspaceId,
      docs: presignedUrls?.join(','),
      invoiceAmount: Number(invoiceDetails?.invoiceAmount),
      invoiceDate: invoiceDetails?.invoiceDate?.toISOString(),
      dueDate: invoiceDetails?.dueDate?.toISOString(),
      docNumber: invoiceDetails?.invoiceNumber,
      inviteId: selectedPrincipal.inviteId || route.params.customerId,
      description: invoiceDetails?.note,
      orderIds: route.params?.orderId ? [Number(route.params?.orderId)] : [],
    });

    if (errorOccured) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Failed to upload file(s)',
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  };

  React.useEffect(() => {
    if (!isEmpty(uploadedFiles)) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        text: 'Upload Invoice',
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFiles.at(-1)?.file);

      fetchInvoiceParsedData({
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: formData,
      });
    }
  }, [uploadedFiles]);
  React.useEffect(() => {
    if (
      invoiceParsedDataResponse?.isSuccess &&
      invoiceParsedDataResponse?.data
    ) {
      setInvoiceDetails((prev) => ({
        ...prev,
        invoiceNumber: invoiceParsedDataResponse?.data?.invoiceNumber ?? '',
        invoiceAmount: invoiceParsedDataResponse?.data?.invoiceAmount ?? '',
        invoiceDate: invoiceParsedDataResponse?.data?.invoiceDate
          ? new Date(invoiceParsedDataResponse?.data?.invoiceDate)
          : invoiceDetails?.invoiceDate,
        dueDate: invoiceParsedDataResponse?.data?.dueDate
          ? new Date(invoiceParsedDataResponse?.data?.dueDate)
          : invoiceDetails?.dueDate,
        note: !isUndefined(invoiceParsedDataResponse?.data?.note)
          ? invoiceParsedDataResponse?.data?.note
          : '',
      }));
    }
  }, [invoiceParsedDataResponse]);

  React.useEffect(() => {
    if (createInvoiceResponse?.isSuccess) {
      if (uploadedFiles?.length !== 0) {
        uploadFilesToS3(createInvoiceResponse?.data?.invoicesId);
      } else {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Invoice created successfully!',
            responseStatus: 'Error',
            type: ErrorVariants.SUCCESS,
          })
        );
      }
      navigation.canGoBack && navigation.goBack();
    } else if (createInvoiceResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Failed to create an invoice',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createInvoiceResponse]);

  React.useEffect(() => {
    if (route.params?.orderNumber) {
      setInvoiceDetails((prev) => ({
        ...prev,
        orderNumber: route.params.orderNumber,
      }));
    }
  }, [route?.params]);

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <TopHeader
        onGoBack={navigation.canGoBack && navigation.goBack}
        headerText={Strings.UPLOAD_INVOICE}
      />
      <ScrollView
        style={globalStyles.mH16}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((item, index) => (
          <React.Fragment key={index}>
            <Text
              style={[
                globalStyles.mT24,
                globalStyles.mB12,
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {item.name}
            </Text>
            {item.element}
          </React.Fragment>
        ))}
      </ScrollView>
      <UploadInvoiceButton
        isDisable={isDisableSubmit}
        isLoading={isLoading}
        onPress={onUploadInvoicePress}
      />
      <BottomSheetModalWrapper
        ref={uploadInvoiceModalRef}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onDismiss={onCloseUploadInvoiceModal}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={globalStyles.mB16}>
            <TouchableOpacity onPress={onCloseUploadInvoiceModal}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.alignSelfFlexStart,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.posAbsolute,
                globalStyles.posLeft0,
                globalStyles.posRight0,
                globalStyles.ttHovesDemiBold18,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.UPLOAD_INVOICE}
            </Text>
          </View>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {uploadActions.map((item, index) => (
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
                {index !== 2 && <Divider style={[globalStyles.divider]} />}
              </View>
            ))}
          </View>
        </View>
      </BottomSheetModalWrapper>
    </View>
  );
};

interface UploadInvoiceButtonProps {
  isDisable: boolean;
  isLoading: boolean;
  onPress: () => void;
}
const UploadInvoiceButton: React.FC<UploadInvoiceButtonProps> = ({
  isDisable,
  onPress,
  isLoading,
}) => {
  return (
    <TouchableOpacity
      disabled={isDisable || isLoading}
      onPress={onPress}
      style={[
        globalStyles.pV16,
        globalStyles.mH16,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'][isDisable ? 'grey' : 'black'],
        },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={colors['lightTheme'].white} />
      ) : (
        <Text
          style={[
            globalStyles.textAlignCenter,
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.UPLOAD_INVOICE}
        </Text>
      )}
    </TouchableOpacity>
  );
};

interface InvoiceDetailsProps {
  invoiceDetails: IInvoiceDetails;
  onUpdateInvoiceDetails: (key: string, value: any) => void;
  isLoading: boolean;
  isShowOrderInput: boolean;
}
const numbersArray = Array.from({ length: 5 }, (_, index) => index + 1);

const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({
  invoiceDetails,
  onUpdateInvoiceDetails,
  isLoading,
  isShowOrderInput,
}) => {
  const inputs = React.useMemo(() => {
    let items: any[] = [
      {
        type: 'text',
        key: 'invoiceNumber',
        label: 'Invoice Number*',
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'invoiceAmount',
        label: 'Invoice Amount*',
        prefix: '₹',
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired, onlyDigits],
      },
      {
        type: 'date',
        key: 'invoiceDate',
        label: 'Invoice Date*',
      },
      {
        type: 'date',
        key: 'dueDate',
        label: 'Due Date',
      },
      {
        type: 'text',
        key: 'note',
        label: 'Note(if any)',
        multiline: true,
      },
    ];

    if (isShowOrderInput) {
      items = [
        {
          type: 'text',
          key: 'orderNumber',
          label: 'Order Number',
          editable: false,
        },
        ...items,
      ];
    }
    return items;
  }, [invoiceDetails, isShowOrderInput]);
  return (
    <View
      style={[
        globalStyles.gap24,
        isLoading && globalStyles.gap12,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {isLoading ? (
        numbersArray.map((val) => (
          <ShimmerView
            key={val}
            height={ACTUAL_HEIGHT * 0.1}
            width={ACTUAL_WIDTH * 0.8}
            visible={false}
            shimmerStyle={{ marginVertical: 10, borderRadius: 20 }}
          />
        ))
      ) : (
        <>
          {inputs.map((inputProps) => {
            return inputProps.type === 'text' ? (
              <AnimatedTextInput
                {...inputProps}
                value={invoiceDetails?.[inputProps.key]}
                onChangeText={(text) =>
                  onUpdateInvoiceDetails(inputProps.key, text)
                }
              />
            ) : (
              <DatePickerInput
                locale="en"
                label={inputProps.label}
                value={invoiceDetails?.[inputProps.key]}
                onChange={(date) => {
                  onUpdateInvoiceDetails(inputProps.key, date);
                }}
                inputMode="start"
                style={[
                  globalStyles.borderWidth1,
                  {
                    backgroundColor: colors['lightTheme'].white,
                  },
                ]}
                // withDateFormatInLabel={false}
              />
            );
          })}
          {/* <AnimatedTextInput
            label="Order Number"
            value={invoiceDetails.orderNumber}
            onChangeText={(orderNumber) =>
              onUpdateInvoiceDetails('orderNumber', orderNumber)
            }
            // validationRules={[valueRequired]}
          />
          <AnimatedTextInput
            label="Invoice Number*"
            value={invoiceDetails.invoiceNumber}
            onChangeText={(invoiceNumber) => {
              onUpdateInvoiceDetails('invoiceNumber', invoiceNumber);
            }}
            validationRules={[valueRequired]}
          />
          <AnimatedTextInput
            label="Invoice Amount*"
            prefix="₹"
            value={invoiceDetails.invoiceAmount}
            onChangeText={(invoiceAmount) => {
              onUpdateInvoiceDetails('invoiceAmount', invoiceAmount);
            }}
            validationRules={[valueRequired, onlyDigits]}
            keyboardType={InputKeyboardType.NUMBER}
          />
          <DatePickerInput
            locale="en"
            label="Invoice Date*"
            value={invoiceDetails?.invoiceDate}
            onChange={(invoiceDate) => {
              onUpdateInvoiceDetails('invoiceDate', invoiceDate);
            }}
            inputMode="start"
            style={[
              globalStyles.borderWidth1,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
            withDateFormatInLabel={false}
          />
          <DatePickerInput
            locale="en"
            label="Due date"
            value={invoiceDetails?.dueDate}
            onChange={(dueDate) => {
              onUpdateInvoiceDetails('dueDate', dueDate);
            }}
            inputMode="start"
            style={[
              globalStyles.borderWidth1,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
            withDateFormatInLabel={false}
          />
          <AnimatedTextInput
            label="Note(if any)"
            multiline={true}
            onChangeText={(note) => {
              onUpdateInvoiceDetails('note', note);
            }}
          /> */}
        </>
      )}
    </View>
  );
};
