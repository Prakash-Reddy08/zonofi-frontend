import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { ActivityIndicator } from 'react-native-paper';
import {
  dispatch,
  DispatchNoteParsedDataResponse,
  ErrorVariants,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  InvoiceParsedDataResponse,
  showToast,
  useAppSelector,
  useCreateDispatchNoteMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  colors,
  DatePickerModal,
  Encoding,
  globalStyles,
  ListShimmerLoader,
  ScreenWrapper,
  SellerActionStackNavProps,
  Strings,
  Text,
  TopHeader,
  UploadDispatchError,
  UploadDispatchFrom,
  UploadFile,
  UploadFileToBotApi,
  UploadMediaModal,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  DispatchDeliveryEditSection,
  DispatchDestinationEditSection,
  DispatchDetailsEditSection,
  DispatchDocumentEditSection,
  DispatchReferenceEditSection,
  DispatchTransportEditSection,
} from './upload-section';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useGetMediaActions } from '@zonofi/chats-native';
import { DispatchNoteEnum, UploadToS3 } from '@zonofi/common';
import { parseDate } from '@zonofi/zono-app';

// Initial form state
const initialUploadForm: UploadDispatchFrom = {
  dispatchDate: undefined,
  dispatchDocNumber: '',
  numOfBoxes: '',
  totalWeightINKg: '',
  transporterName: '',
  vehicleNumber: '',
  driverName: '',
  type: 'Invoice',
  driverPhone: '',
  destinationCity: '',
  destinationZipCode: '',
  destinationAddress: '',
  termsOfDelivery: '',
  orderIds: [],
  invoiceIds: [],
  updateCustomerMaster: false,
};

const initialDispatchError = {
  dispatchDocNumber: '',
  dispatchDate: '',
  numOfBoxes: '',
  totalWeightINKg: '',
};

export const UploadDispatchScreen: React.FC<
  SellerActionStackNavProps<'UploadDispatchScreen'>
> = ({ navigation, route }) => {
  // Refs and state hooks
  const uploadActionModalRef = React.useRef<BottomSheetModal>(null);
  const [uploadForm, setUploadForm] =
    React.useState<UploadDispatchFrom>(initialUploadForm);
  const [uploadError, setUploadError] =
    React.useState<UploadDispatchError>(initialDispatchError);
  const [uploadedDoc, setUploadedDoc] = React.useState<UploadFile[]>([]);
  const [isFileParsing, setIsFileParsing] = React.useState<boolean>(false);
  const [isSubmitButtonLoading, setIsSubmitButtonLoading] =
    React.useState<boolean>(false);
  const [openDateModal, setOpenDateModal] = React.useState<boolean>(false);

  // RTK selectors and mutations
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: channelId } = currentChannel || {};
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [createDispatchNote] = useCreateDispatchNoteMutation();
  const [createDispatchNote2] = useCreateDispatchNoteMutation();

  const isError = React.useMemo(
    () => Object.values(uploadError).some(Boolean),
    [uploadError]
  );

  // Helper: dispatch error toast
  const showErrorToast = React.useCallback((errorMessage?: string) => {
    dispatch(
      showToast({
        canDisplay: true,
        message: errorMessage || Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'Error',
        type: ErrorVariants.DANGER,
      })
    );
  }, []);

  const showSuccessToast = React.useCallback(() => {
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.DISPATCH_CREATED_SUCCESS,
        responseStatus: 'Error',
        type: ErrorVariants.SUCCESS,
      })
    );
  }, []);

  // Helper: get DispatchNote type enum
  const getDispatchNoteEnum = React.useCallback(
    () => DispatchNoteEnum.INVOICE,
    []
  );

  // Called after file is parsed successfully
  const onUploadFileParseSuccess = React.useCallback(
    (res: DispatchNoteParsedDataResponse) => {
      const response = res.parsedText.response.extracted_data;
      setIsFileParsing(false);
      setUploadForm((prev) => ({
        ...prev,
        dispatchDocNumber:
          response?.lrNo || response?.dispatchDocNo || prev.dispatchDocNumber,
        transporterName: response?.dispatchedThrough || prev.transporterName,
        vehicleNumber: response?.motorVehicleNo || prev.vehicleNumber,
        dispatchDate:
          parseDate(String(response?.deliveryNoteDate))?.toDate() ||
          prev?.dispatchDate,
        destinationZipCode: response?.Pincode || prev?.destinationZipCode,
        destinationAddress: response?.destination || prev?.destinationAddress,
        termsOfDelivery: response?.termsOfDelivery || prev?.termsOfDelivery,
      }));
    },
    []
  );

  // Handle document upload & parsing
  const onUploadDispatchDoc = React.useCallback(
    (doc: UploadFile) => {
      setUploadedDoc([doc]);

      const activity = {
        type: 'upload',
        intent: 'invoice',
        conversation: { id: uuidv4() },
        channelId: channelId,
        inviteId: selectedPrincipal?.inviteId,
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        text: 'Invoice',
      };

      const file = {
        fileSource: String(doc?.path),
        contentType: String(doc?.type),
      };

      setIsFileParsing(true);
      UploadFileToBotApi(
        selectedPrincipal?.principalWorkspaceId || workspaceId,
        file,
        activity,
        onUploadFileParseSuccess,
        () => setIsFileParsing(false),
        `invoiceservice/dispatch-parser?workspaceId=${workspaceId}`
      );
    },
    [channelId, selectedPrincipal, workspaceId, onUploadFileParseSuccess]
  );

  // Media action handlers
  const { onCameraOpen, onGalleryOpen, onDocumentOpen } = useGetMediaActions({
    onUploadPic: (media) => {
      uploadActionModalRef.current?.dismiss();
      onUploadDispatchDoc({
        type: media?.mime,
        path: media?.path,
        size: media?.size,
        name:
          media?.filename || media?.path?.split('/').at(-1)?.split('.')?.[0],
      });
    },
    onUploadDoc: (doc) => {
      uploadActionModalRef.current?.dismiss();
      onUploadDispatchDoc({
        path: doc?.[0]?.uri,
        type: doc?.[0]?.type || '',
        size: doc[0]?.size || 2,
        name: doc[0]?.name || doc?.[0]?.uri?.split('/').at(-1)?.split('.')?.[0],
      });
    },
    onClose: () => uploadActionModalRef.current?.dismiss(),
  });

  // Date picker functions
  const onOpenDatePicker = () => setOpenDateModal(true);
  const onCloseDatePicker = () => setOpenDateModal(false);
  const onConfirmDate = ({ date }: { date: Date }) => {
    setUploadForm((prev) => ({ ...prev, dispatchDate: date }));
    onCloseDatePicker();
  };

  // Update form helper
  const onUpdateForm = React.useCallback(
    (params: Partial<UploadDispatchFrom>) => {
      setUploadForm((prev) => ({ ...prev, ...params }));
    },
    []
  );

  // Handle navigation params file upload on mount/update
  React.useEffect(() => {
    if (route.params.file) {
      const doc = route.params.file;
      onUploadDispatchDoc({
        path: doc.uri,
        type: doc?.type || '',
        size: doc.size || 2,
        name: doc?.name || doc?.uri?.split('/').at(-1)?.split('.')?.[0],
      });
    }
  }, [route.params?.file, onUploadDispatchDoc]);

  // Handle Error
  React.useEffect(() => {
    setUploadError((prev) => ({
      ...prev,
      dispatchDocNumber: uploadForm.dispatchDocNumber
        ? ''
        : Strings.FILL_MANDATORY_FIELD,
      dispatchDate: uploadForm.dispatchDocNumber
        ? ''
        : Strings.FILL_MANDATORY_FIELD,
      numOfBoxes:
        uploadForm.numOfBoxes || uploadForm.totalWeightINKg
          ? ''
          : Strings.FILL_MANDATORY_FIELD,
      totalWeightINKg:
        uploadForm.numOfBoxes || uploadForm.totalWeightINKg ? '' : ' ',
    }));
  }, [uploadForm]);

  // Submit handler for creating dispatch note and uploading document
  const onSubmitButtonPress = React.useCallback(async () => {
    if (!uploadedDoc.length) {
      showErrorToast('Please upload dispatch document to proceed');
      return;
    }

    setIsSubmitButtonLoading(true);
    try {
      // Create initial dispatch note
      const dispatchNotePayload = {
        inviteId: selectedPrincipal.inviteId || '',
        workspaceId,
        dispatchDocNumber: uploadForm.dispatchDocNumber,
        dispatchDate: uploadForm.dispatchDate
          ? moment(uploadForm.dispatchDate).format('YYYY-MM-DD')
          : '',
        numOfBoxes: uploadForm.numOfBoxes,
        totalWeightINKg: uploadForm.totalWeightINKg,
        transporterName: uploadForm.transporterName,
        vehicleNumber: uploadForm.vehicleNumber,
        driverName: uploadForm.driverName,
        type: getDispatchNoteEnum(),
        driverPhone:
          uploadForm.driverPhone.length === 10 ? uploadForm.driverPhone : '',
        destinationCity: uploadForm.destinationCity,
        destinationZipCode: uploadForm.destinationZipCode,
        destinationAddress: uploadForm.destinationAddress,
        termsOfDelivery: uploadForm.termsOfDelivery,
        orderIds: uploadForm.orderIds.map(Number).filter((id) => id !== 0),
        invoiceIds: uploadForm.invoiceIds.filter((id) => id !== '0'),
      };

      const createRes = await createDispatchNote(dispatchNotePayload).unwrap();

      const uploadDocRes = await uploadDocument({
        workspaceId,
        documentType: 'dispatch',
        mimeType: uploadedDoc[0]?.type,
        subType: getDispatchNoteEnum(),
        entityId: createRes.id,
      }).unwrap();

      try {
        const fileData = await ReactNativeBlobUtil.fs.readFile(
          uploadedDoc[0].path,
          Encoding.BASE_64
        );

        // Upload file to S3 using presigned URL
        const presignedUrl = uploadDocRes.presignedUrl;
        await UploadToS3(presignedUrl, {
          uri: fileData,
          type: uploadedDoc[0]?.type,
        });

        await createDispatchNote2({
          id: createRes.id,
          inviteId: selectedPrincipal.inviteId || '',
          workspaceId,
          dispatchDocNumber: createRes.dispatchDocNumber,
          dispatchDate: uploadForm.dispatchDate
            ? moment(uploadForm.dispatchDate).format('YYYY-MM-DD')
            : '',
          type: getDispatchNoteEnum(),
          docs: { [getDispatchNoteEnum()]: presignedUrl },
        }).unwrap();
        showSuccessToast();

        setTimeout(
          () =>
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
              screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
            }),
          500
        );
      } catch (error) {
        console.error('File upload error:', error);
        showErrorToast();
      }
    } catch (error) {
      console.error('Dispatch note creation error:', error);
      showErrorToast();
    } finally {
      setIsSubmitButtonLoading(false);
    }
  }, [
    createDispatchNote,
    createDispatchNote2,
    uploadDocument,
    getDispatchNoteEnum,
    selectedPrincipal,
    uploadForm,
    uploadedDoc,
    workspaceId,
    showErrorToast,
    showSuccessToast,
    navigation,
  ]);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={Strings.UPLOAD_DISPATCH}
        subHeaderText={
          selectedPrincipal?.customerName ||
          selectedPrincipal?.spaceName ||
          'N/A'
        }
        onGoBack={() => navigation.canGoBack() && navigation.goBack()}
        showBorderBottom
      />

      <ScrollView
        contentContainerStyle={[globalStyles.p16, globalStyles.gap16]}
        keyboardShouldPersistTaps={'handled'}
      >
        <DispatchDocumentEditSection
          items={uploadedDoc}
          onRemove={() => setUploadedDoc([])}
          onUpload={() => uploadActionModalRef.current?.present()}
        />

        {isFileParsing ? (
          <View
            style={[
              globalStyles.p16,
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <ListShimmerLoader
              listItemCount={5}
              height={ACTUAL_HEIGHT * 0.065}
              width={ACTUAL_WIDTH * 0.84}
              shimmerStyle={globalStyles.borderRd6}
            />
          </View>
        ) : (
          <>
            <DispatchDetailsEditSection
              uploadError={uploadError}
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
              onOpenDatePicker={onOpenDatePicker}
            />
            <DispatchTransportEditSection
              key="transport"
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
            />
            <DispatchDestinationEditSection
              key="destination"
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
            />
            <DispatchDeliveryEditSection
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
            />
            <DispatchReferenceEditSection
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
            />
          </>
        )}
      </ScrollView>

      <TouchableOpacity
        disabled={isFileParsing || isSubmitButtonLoading || isError}
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.p16,
          globalStyles.mH16,
          globalStyles.borderRd12,
          globalStyles.mB16,
          {
            backgroundColor:
              isFileParsing || isSubmitButtonLoading || isError
                ? colors['lightTheme'].grey
                : colors['lightTheme'].black,
          },
        ]}
        onPress={onSubmitButtonPress}
      >
        {isSubmitButtonLoading ? (
          <ActivityIndicator
            color={colors['lightTheme'].white}
            size={'small'}
          />
        ) : (
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].white },
            ]}
          >
            {Strings.CREATE_DISPATCH_NOTE}
          </Text>
        )}
      </TouchableOpacity>

      <UploadMediaModal
        ref={uploadActionModalRef}
        onDocumentOpen={onDocumentOpen}
        onCameraOpen={onCameraOpen}
        onGalleryOpen={onGalleryOpen}
        tittleText={Strings.UPLOAD_X.replace('X', 'Dispatch')}
      />

      <DatePickerModal
        visible={openDateModal}
        locale="en"
        mode="single"
        date={uploadForm.dispatchDate}
        onDismiss={onCloseDatePicker}
        onConfirm={onConfirmDate}
        saveLabel="apply"
        label="Select Dispatch Date"
      />
    </ScreenWrapper>
  );
};
