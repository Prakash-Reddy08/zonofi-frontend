import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { isIos, UploadToS3 } from '@zonofi/common';
import {
  DocumentMimeTypes,
  ErrorVariants,
  InvoiceParsedDataResponse,
  OrderStatusEnum,
  closeChatActionDrawer,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateInvoiceMutation,
  useListOrdersMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  DocumentView,
  Encoding,
  InvoiceInputs,
  OrderNumbers,
  ScreenWrapper,
  Strings,
  Text,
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
import ReactNativeBlobUtil from 'react-native-blob-util';
import Icon from 'react-native-easy-icon';
import { Image as CropRectImage } from 'react-native-image-crop-picker';
import moment from 'moment';
import { DocumentPickerResponse } from 'react-native-document-picker';
import { v4 as uuidv4 } from 'uuid';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { useGetMediaActions } from '@zonofi/chats-native';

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
  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();
  const [createInvoice2, createInvoiceResponse2] = useCreateInvoiceMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: channelId, channelName, isLockedCustomer } = currentChannel || {};

  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [fetchOrders, fetchOrdersResponse] = useListOrdersMutation();
  const [orderlistOptions, setOrderlistOptions] = React.useState<
    OrderNumbers[]
  >([]);

  const onUpdateInvoiceDetails = React.useCallback((key: any, value: any) => {
    setInvoiceDetails((prev) => ({ ...prev, [key]: value }));
  }, []);

  const onUploadPic = async (media: CropRectImage) => {
    onCloseUploadInvoiceModal();
    const fileData = await ReactNativeBlobUtil.fs.readFile(
      media?.path,
      Encoding.BASE_64
    );
    onUpdateUploadedFiles({
      type: media?.mime,
      path: media?.path,
      name: media?.filename || uuidv4(),
      size: media?.size,
      file: fileData,
    });
  };

  const onUploadDoc = async (response: DocumentPickerResponse[]) => {
    onCloseUploadInvoiceModal();
    try {
      const fileData = await ReactNativeBlobUtil.fs.readFile(
        response?.[0]?.uri,
        Encoding.BASE_64
      );
      onUpdateUploadedFiles({
        type: String(response?.[0]?.type),
        path: String(response?.[0]?.uri),
        size: Number(response?.[0]?.size),
        name: response?.[0]?.name || uuidv4(),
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
  };

  const onCloseUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.close();
    uploadInvoiceModalRef.current?.dismiss();
  };

  const { onCameraOpen, onGalleryOpen, onDocumentOpen } = useGetMediaActions({
    onUploadPic,
    onUploadDoc,
    onClose: onCloseUploadInvoiceModal,
  });

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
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
          customerIds: [String(customerId)],
        },
      },
    });
  };

  const onUpdateUploadedFiles = (newFile: UploadFile) => {
    const fileSize = getFileSize(Number(newFile?.size));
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
      docType: 'INV',
    });
  };

  const uploadFilesToS3 = async (invoiceId: string) => {
    let errorOccured = false;
    const presignedUrls: string[] = [];
    const uploadPromises = uploadedFiles.map(async (item, index) => {
      const response = await uploadDocument({
        workspaceId: workspaceId,
        documentType: 'invoice',
        entityId: invoiceId,
        mimeType: item?.type,
        subType: 'official',
        sequenceNo: (index + 1).toString(),
      })
        .unwrap()
        .catch(() => {
          setUploadButtonLoading(false);
          errorOccured = true;
        });

      if (response?.presignedUrl) {
        const presignedUrl = response.presignedUrl;
        presignedUrls.push(presignedUrl);

        try {
          await UploadToS3(presignedUrl, {
            uri: item?.file as any,
            type: item?.type,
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
      docType: 'INV',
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
        parseDate(String(response?.invoiceDate))?.toDate() ?? prev?.invoiceDate,
      dueDate: parseDate(String(response?.dueDate))?.toDate() ?? prev?.dueDate,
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
        //@ts-ignore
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
      const activity = {
        type: 'upload',
        intent: 'invoice',
        conversation: { id: uuidv4() },
        channelId: channelId,
        inviteId: customerId,
        workspaceId: workspaceId,
        text: 'Upload Invoice',
      };

      const currentFile = uploadedFiles.at(-1);
      const file = {
        fileSource: String(currentFile?.path),
        contentType: String(currentFile?.type),
      };

      UploadFileToBotApi(
        selectedPrincipal?.principalWorkspaceId || workspaceId,
        file,
        activity,
        uploadSuccess,
        onUploadError
      );
    }
  }, [uploadedFiles]);

  React.useEffect(() => {
    if (createInvoiceResponse?.isSuccess && uploadedFiles?.length > 0) {
      uploadFilesToS3(String(createInvoiceResponse?.data?.invoicesId));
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

      setUploadedFiles([]);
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
    if (!route.params?.file) return;

    const file = route.params.file;

    const updatedUploadedFile = async () => {
      try {
        const filePath = isIos() ? file.uri.replace('file://', '') : file.uri;
        let fileData;

        if (isIos() && file.type === 'application/pdf') {
          const res = await ReactNativeBlobUtil.config({
            fileCache: true,
            appendExt: 'pdf',
          }).fetch('GET', file.uri);

          fileData = await res.readFile(Encoding.BASE_64);
        } else {
          fileData = await ReactNativeBlobUtil.fs.readFile(
            filePath,
            Encoding.BASE_64
          );
        }

        onUpdateUploadedFiles({
          type: file.type,
          path: file.uri,
          name: file.name || uuidv4(),
          size: file.size,
          file: fileData,
        });
      } catch (err) {
        console.log('Error reading file:', err);
      }
    };

    updatedUploadedFile();
  }, [route.params?.file]);

  const showLockedCustomerMsg = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: `${channelName ?? 'customer'} is Locked`,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
  };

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
          showViewText={false}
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
    [invoiceDetails, uploadedFiles, orderlistOptions, isFileParsing]
  );

  const onGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      dispatch(closeChatActionDrawer());
    }
  };

  return (
    <ScreenWrapper
      containerStyle={[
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
        onPress={
          isLockedCustomer ? showLockedCustomerMsg : onUploadInvoicePress
        }
      />
      <UploadMediaModal
        ref={uploadInvoiceModalRef}
        onDocumentOpen={onDocumentOpen}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
      />
    </ScreenWrapper>
  );
};
