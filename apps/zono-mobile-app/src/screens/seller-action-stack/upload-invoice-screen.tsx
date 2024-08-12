import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  DocumentMimeTypes,
  ErrorVariants,
  closeChatActionDrawer,
  InvoiceParsedDataResponse,
  OrderStatusEnum,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getSharedIntent,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateInvoiceMutation,
  useLazyGetInvoiceParsedDataQuery,
  useListOrdersMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  DocumentView,
  Encoding,
  InvoiceInputs,
  OrderNumbers,
  Strings,
  TopHeader,
  UploadFile,
  UploadFileToBotApi,
  UploadInvoiceButton,
  UploadInvoiceInputs,
  UploadMediaModal,
  ZONOAPPROUTES,
  colors,
  getFileSize,
  globalStyles,
  parseDate,
} from '@zonofi/zono-app';
import { isEmpty, isUndefined } from 'lodash';
import React from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import DocumentPicker from 'react-native-document-picker';
import Icon from 'react-native-easy-icon';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import {
  PERMISSIONS,
  RESULTS,
  check,
  openSettings,
  request,
} from 'react-native-permissions';
import { v4 as uuidv4 } from 'uuid';
import { SellerActionStackNavProps } from '../../navigation';
import moment from 'moment';
import { UploadToS3 } from '@zonofi/common';

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: false,
  freeStyleCropEnabled: true,
};

const initialInvoiceDetails: UploadInvoiceInputs = {
  orderNumbers: {
    refOrderNumber: 'Select Order',
    orderId: 0,
    orderValue: '',
    orderDate: '',
  },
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
  const [uploadedFiles, setUploadedFiles] = React.useState<UploadFile[]>([]);
  const [isUploadButtonLoading, setUploadButtonLoading] =
    React.useState<boolean>(false);
  const [isFileParsing, setIsFileParsing] = React.useState<boolean>(false);
  const [invoiceDetails, setInvoiceDetails] =
    React.useState<UploadInvoiceInputs>(initialInvoiceDetails);
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();
  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();
  const [createInvoice2, createInvoiceResponse2] = useCreateInvoiceMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [fetchOrders, fetchOrdersResponse] = useListOrdersMutation();
  const [orderlistOptions, setOrderlistOptions] = React.useState<
    OrderNumbers[]
  >([]);
  const onUpdateInvoiceDetails = React.useCallback((key, value) => {
    setInvoiceDetails((prev) => ({ ...prev, [key]: value }));
  }, []);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sharedIntent = useAppSelector(getSharedIntent);
  const subHeaderText = useAppSelector(getUserData)?.firstName;
  const isDisableSubmit = React.useMemo(
    () =>
      isEmpty(invoiceDetails.invoiceNumber) ||
      isEmpty(invoiceDetails.invoiceAmount) ||
      !Boolean(invoiceDetails.invoiceDate) ||
      isEmpty(uploadedFiles),
    [uploadedFiles, invoiceDetails]
  );
  const customerId = React.useMemo(
    () =>
      route.params?.customerId ||
      selectedPrincipal?.inviteId ||
      currentChannel?.customerId,
    [route.params, selectedPrincipal, currentChannel]
  );
  const onUploadError = () => {
    setIsFileParsing(false);
  };

  const getOrders = () => {
    fetchOrders({
      params: {
        workspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        customerId: '',
        pageNo: 1,
        pageSize: 20,
        searchKeyword: '',
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        skip: 1,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        startDate: moment()
          .subtract(1, 'year')
          .startOf('year')
          .format()
          .toString(),
        endDate: moment().endOf('day').format().toString(),
        filterModel: {
          headDivisionIds: [],
          divisionIds: [],
          cfaIds: [],
          status: [
            OrderStatusEnum.APPROVED,
            OrderStatusEnum.CONFIRMED,
            OrderStatusEnum.WAITING_FOR_CONFIRMATION,
            OrderStatusEnum.APPROVED_BY_CFA,
          ],
          customerIds: [customerId],
        },
      },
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
    setUploadedFiles((prev) => [...prev, newFile]);
  };

  const onRemoveUploadFile = (fileIndex: number) => {
    const filteredFiles = uploadedFiles?.filter(
      (_, index) => index !== fileIndex
    );
    setUploadedFiles(filteredFiles);
  };

  const onOpenUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.present();
  };
  const onCloseUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.close();
    uploadInvoiceModalRef.current?.dismiss();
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
      .catch((error) => {
        console.error(error);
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
      .catch((error) => {
        console.error(error);
      });
  };
  const onUploadDoc = React.useCallback(async () => {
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

      console.error(err);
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
        console.error(error);
      });
  };
  const onUploadInvoicePress = () => {
    setUploadButtonLoading(true);
    createInvoice({
      workspaceId: workspaceId,
      invoiceAmount: Number(invoiceDetails?.invoiceAmount?.replace(/,/g, '')),
      invoiceDate: invoiceDetails?.invoiceDate?.toISOString(),
      dueDate: invoiceDetails?.dueDate?.toISOString(),
      docNumber: invoiceDetails?.invoiceNumber,
      inviteId: customerId,
      description: invoiceDetails?.note,
      orderIds: [invoiceDetails?.orderNumbers?.orderId],
      dontPublishEvent: true,
      docs: '',
    });
  };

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
          await UploadToS3({
            presignedUrl,
            file: {
              uri: item.path,
              type: item.type,
            },
            isMobile: true,
          });
        } catch (e) {
          console.error(e);
          errorOccured = true;
        }
      }
    });

    await Promise.all(uploadPromises);

    createInvoice2({
      workspaceId: workspaceId,
      docs: presignedUrls?.join(','),
      invoiceAmount: Number(invoiceDetails?.invoiceAmount?.replace(/,/g, '')),
      invoiceDate: invoiceDetails?.invoiceDate?.toISOString(),
      dueDate: invoiceDetails?.dueDate?.toISOString(),
      docNumber: invoiceDetails?.invoiceNumber,
      inviteId: customerId,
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

  const uploadSuccess = (response: InvoiceParsedDataResponse) => {
    setIsFileParsing(false);
    setInvoiceDetails((prev) => ({
      ...prev,
      invoiceNumber: response?.invoiceNumber ?? prev.invoiceNumber,
      invoiceAmount: response?.invoiceAmount ?? prev.invoiceAmount,
      invoiceDate:
        parseDate(response?.invoiceDate)?.toDate() ?? prev?.invoiceDate,
      dueDate: parseDate(response?.dueDate)?.toDate() ?? prev?.dueDate,
      note: !isUndefined(response?.note) ? response?.note : '',
    }));
  };

  React.useEffect(() => {
    if (fetchOrdersResponse?.isSuccess) {
      const orders = fetchOrdersResponse?.data?.order?.filter(
        (order) => order?.id !== Number(route.params?.orderId)
      );

      setOrderlistOptions([
        initialInvoiceDetails.orderNumbers,
        ...(orders?.map((item) => {
          return {
            refOrderNumber: item?.orderMetaData?.refOrderNumber,
            orderId: item?.id,
            orderDate: item?.documentDate,
            orderValue: item?.totalWithTax,
          };
        }) || []),
      ]);
    }
  }, [fetchOrdersResponse]);

  React.useEffect(() => {
    if (!isEmpty(uploadedFiles)) {
      setIsFileParsing(true);
      // onFileUpload();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: customerId,
        workspaceId: workspaceId,
        text: 'Upload Invoice',
      };

      const currentFile = uploadedFiles.at(-1);
      const file = {
        fileSource: currentFile?.path,
        contentType: currentFile?.type,
      };

      UploadFileToBotApi(
        selectedPrincipal?.principalWorkspaceId || workspaceId,
        file,
        activity,
        uploadSuccess,
        onUploadError
      );
      // const formData = new FormData();
      // const activity = {
      //   type: 'upload',
      //   intent: 'invoice',
      //   conversation: { id: uuidv4() },
      //   channelId: currentChannel?.id,
      //   inviteId: customerId,
      //   workspaceId: workspaceId,
      //   text: 'Upload Invoice',
      // };
      // formData.append('activity', JSON.stringify(activity));
      // formData.append('file', uploadedFiles.at(-1)?.file);

      // fetchInvoiceParsedData({
      //   sellerWorkspaceId:
      //     selectedPrincipal?.principalWorkspaceId || workspaceId,
      //   body: formData,
      // });
    }
  }, [uploadedFiles]);

  // React.useEffect(() => {
  //   if (
  //     invoiceParsedDataResponse?.isSuccess &&
  //     invoiceParsedDataResponse?.data
  //   ) {
  //     setInvoiceDetails((prev) => ({
  //       ...prev,
  //       invoiceNumber:
  //         invoiceParsedDataResponse?.data?.invoiceNumber ?? prev.invoiceNumber,
  //       invoiceAmount:
  //         invoiceParsedDataResponse?.data?.invoiceAmount ?? prev.invoiceAmount,
  //       invoiceDate: invoiceParsedDataResponse?.data?.invoiceDate
  //         ? new Date(invoiceParsedDataResponse?.data?.invoiceDate)
  //         : prev?.invoiceDate,
  //       dueDate: invoiceParsedDataResponse?.data?.dueDate
  //         ? new Date(invoiceParsedDataResponse?.data?.dueDate)
  //         : prev?.dueDate,
  //       note: !isUndefined(invoiceParsedDataResponse?.data?.note)
  //         ? invoiceParsedDataResponse?.data?.note
  //         : '',
  //     }));
  //   }
  // }, [invoiceParsedDataResponse]);

  React.useEffect(() => {
    if (createInvoiceResponse?.isSuccess && uploadedFiles?.length > 0) {
      uploadFilesToS3(createInvoiceResponse?.data?.invoicesId);
    }
    if (createInvoiceResponse?.isError) {
      setUploadButtonLoading(false);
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
    if (createInvoiceResponse2.isSuccess) {
      setUploadButtonLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Invoice created successfully!',
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    }
    if (createInvoiceResponse2?.isError) {
      setUploadButtonLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Failed to create an invoice',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createInvoiceResponse2]);

  React.useEffect(() => {
    if (route.params?.orderNumber && route.params?.orderId) {
      const orderNumbers = {
        refOrderNumber: route.params?.orderNumber,
        orderId: Number(route.params?.orderId),
        orderValue: '',
        orderDate: '',
      };
      setInvoiceDetails((prev) => ({
        ...prev,
        orderNumbers: orderNumbers,
      }));

      setOrderlistOptions([initialInvoiceDetails.orderNumbers, orderNumbers]);
    } else {
      getOrders();
    }
  }, [route?.params]);

  React.useEffect(() => {
    if (route.params?.isFromSharedIntent && sharedIntent) {
      const updatedUploadedFile = async () => {
        const fileData = await ReactNativeBlobUtil.fs.readFile(
          sharedIntent.uri,
          Encoding.BASE_64
        );
        onUpdateUploadedFiles({
          type: sharedIntent?.type,
          path: sharedIntent?.uri,
          name: sharedIntent?.name,
          size: sharedIntent?.size,
          file: fileData,
        });
      };
      updatedUploadedFile();
    }
  }, [route?.params?.isFromSharedIntent, sharedIntent]);

  const InvoiceDocument = () => (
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
        <DocumentView
          item={item}
          key={index}
          onCrossPress={() => onRemoveUploadFile(index)}
        />
      ))}
    </View>
  );

  const sections = React.useMemo(
    () => [
      {
        name: Strings.INVOICE_DOCUMENT.toUpperCase(),
        element: <InvoiceDocument />,
      },
      {
        name: Strings.INVOICE_DETAILS.toUpperCase(),
        element: (
          <InvoiceInputs
            orderList={orderlistOptions}
            invoiceDetails={invoiceDetails}
            onUpdateInvoiceDetails={onUpdateInvoiceDetails}
            isLoading={isFileParsing}
            isDisableOrderSelection={
              Boolean(route.params?.orderNumber) &&
              Boolean(route.params?.orderId)
            }
          />
        ),
      },
    ],
    [
      invoiceDetails,
      uploadedFiles,
      invoiceParsedDataResponse,
      orderlistOptions,
      isFileParsing,
    ]
  );

  const onGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      dispatch(closeChatActionDrawer());
    }
  };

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
        onGoBack={onGoBack}
        headerText={Strings.UPLOAD_INVOICE}
        subHeaderText={`Threads / ${subHeaderText}`}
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
        isLoading={isUploadButtonLoading}
        onPress={onUploadInvoicePress}
      />
      <UploadMediaModal
        ref={uploadInvoiceModalRef}
        onDocumentOpen={onDocumentOpen}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
      />
    </View>
  );
};
