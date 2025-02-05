import {
  dispatch,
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
  colors,
  DatePickerModal,
  Encoding,
  globalStyles,
  ListShimmerLoader,
  parseDate,
  SellerActionStackNavProps,
  Strings,
  Text,
  TopHeader,
  UploadDispatchFrom,
  UploadFile,
  UploadFileToBotApi,
  UploadMediaModal,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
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
import ReactNativeBlobUtil from 'react-native-blob-util';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { DispatchNoteEnum, UploadToS3 } from '@zonofi/common';

const initialUploadForm = {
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
export const UploadDispatchScreen: React.FC<
  SellerActionStackNavProps<'UploadDispatchScreen'>
> = ({ navigation, route }) => {
  const uploadActionModalRef = React.useRef<BottomSheetModal>();
  const [uploadForm, setUploadForm] =
    React.useState<UploadDispatchFrom>(initialUploadForm);
  const [isFileParsing, setIsFileParsing] = React.useState<boolean>(false);
  const [isSubmitButtonLoading, setIsSubmitButtonLoading] =
    React.useState<boolean>(false);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: channelId } = currentChannel || {};
  const [uploadedDoc, setUploadedDoc] = React.useState<UploadFile[]>([]);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [openDateModal, setOpenDateModal] = React.useState<boolean>(false);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [createDispatchNote, createDispatchNoteRes] =
    useCreateDispatchNoteMutation();
  const [createDispatchNote2, createDispatchNoteRes2] =
    useCreateDispatchNoteMutation();

  const getDispatchNoteEnum = () => DispatchNoteEnum.INVOICE;
  const onUploadFileParseSucess = React.useCallback(
    (response: InvoiceParsedDataResponse) => {
      setIsFileParsing(false);
      setUploadForm((prev) => ({
        ...prev,
        dispatchDocNumber:
          response?.lrNo || response?.dispatchDocNo || prev.dispatchDocNumber,
        transporterName: response?.dispatchedThrough || prev.transporterName,
        vehicleNumber: response?.motorVehicleNo || prev.vehicleNumber,
        dispatchDate:
          parseDate(String(response?.deliveryNoteDate))?.toDate() ??
          prev?.dispatchDate,
        destinationZipCode: response?.Pincode || prev?.destinationZipCode,
        destinationAddress: response?.destination || prev?.destinationAddress,
        termsOfDelivery: response?.termsOfDelivery || prev?.termsOfDelivery,
      }));
    },
    []
  );

  const onUploadDispatchDoc = React.useCallback((doc: UploadFile) => {
    setUploadedDoc([doc]);
    const activity = {
      type: 'upload',
      intent: 'invoice',
      conversation: { id: uuidv4() },
      channelId: channelId || '6bae21c5-01d7-424a-b649-37296551b796',
      inviteId:
        selectedPrincipal.inviteId || 'fc6da057-ace3-44b0-82ef-c7097649feac',
      workspaceId:
        selectedPrincipal?.principalWorkspaceId ||
        workspaceId ||
        '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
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
      onUploadFileParseSucess,
      () => setIsFileParsing(false)
    );
  }, []);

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

  const onOpenDatePicker = () => {
    setOpenDateModal(true);
  };

  const onCloseDatePicker = () => {
    setOpenDateModal(false);
  };

  const onConfirmDate = ({ date }: { date: Date }) => {
    onUpdateForm({ dispatchDate: date });
    onCloseDatePicker();
  };

  const onUpdateForm = React.useCallback(
    (params: Partial<UploadDispatchFrom>) => {
      setUploadForm((prev) => ({
        ...prev,
        ...params,
      }));
    },
    []
  );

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
  }, [route?.params?.file, onUploadDispatchDoc]);

  const onSubmitButtonPress = React.useCallback(() => {
    setIsSubmitButtonLoading(true);
    createDispatchNote({
      inviteId:
        selectedPrincipal.inviteId || 'fc6da057-ace3-44b0-82ef-c7097649feac',
      workspaceId: workspaceId,
      dispatchDocNumber: uploadForm.dispatchDocNumber,
      dispatchDate: uploadForm.dispatchDate
        ? moment(uploadForm.dispatchDate).format()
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
      orderIds: uploadForm.orderIds.map(Number),
      invoiceIds: uploadForm.invoiceIds,
    });
  }, [createDispatchNote, workspaceId, selectedPrincipal, uploadForm]);

  React.useEffect(() => {
    if (
      createDispatchNoteRes.isSuccess &&
      !createDispatchNoteRes.isLoading &&
      uploadedDoc.length
    ) {
      uploadDocument({
        workspaceId: workspaceId,
        documentType: 'dispatch',
        mimeType: uploadedDoc[0]?.type,
        subType: getDispatchNoteEnum(),
        entityId: createDispatchNoteRes?.data?.id,
      })
        .then(async (res: any) => {
          try {
            const fileData = await ReactNativeBlobUtil.fs.readFile(
              uploadedDoc?.[0]?.path,
              Encoding.BASE_64
            );
            UploadToS3(res?.data?.presignedUrl, {
              uri: fileData,
              type: uploadedDoc?.[0]?.type,
            });
            return res?.data?.presignedUrl;
          } catch (e) {
            console.log('error', e);
          }
        })
        .then((presignedUrl) => {
          createDispatchNote2({
            id: createDispatchNoteRes?.data?.id,
            inviteId:
              selectedPrincipal.inviteId ||
              'fc6da057-ace3-44b0-82ef-c7097649feac',
            workspaceId: workspaceId,
            dispatchDocNumber: createDispatchNoteRes?.data.dispatchDocNumber,
            dispatchDate: uploadForm.dispatchDate
              ? moment(uploadForm.dispatchDate).format()
              : '',
            docs: {
              [getDispatchNoteEnum()]: presignedUrl,
            },
          });
        })
        .catch(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: 'Something went wrong. Please try again!',
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
        })
        .finally(() => {
          setIsSubmitButtonLoading(false);
        });
    }
    if (createDispatchNoteRes2.isError) {
      setIsSubmitButtonLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong. Please try again!',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createDispatchNoteRes.isSuccess]);

  React.useEffect(() => {
    if (createDispatchNoteRes2.isSuccess && !createDispatchNoteRes2.isLoading) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    }
    if (createDispatchNoteRes2.isError) {
      setIsSubmitButtonLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong. Please try again!',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createDispatchNoteRes2]);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB80,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.UPLOAD_DISPATCH}
        subHeaderText={selectedPrincipal?.customerName || 'N/A'}
        onCrossPress={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        showBorderBottom
      />

      <ScrollView
        contentContainerStyle={[globalStyles.p16, globalStyles.gap16]}
      >
        <DispatchDocumentEditSection
          items={uploadedDoc}
          onRemove={() => {
            setUploadedDoc([]);
          }}
          onUpload={() => {
            uploadActionModalRef?.current?.present();
          }}
        />
        {isFileParsing ? (
          <ListShimmerLoader listItemCount={4} height={ACTUAL_HEIGHT * 0.1} />
        ) : (
          <>
            <DispatchDetailsEditSection
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
              onOpenDatePicker={onOpenDatePicker}
            />
            <DispatchTransportEditSection
              key={1}
              uploadForm={uploadForm}
              onUpdateForm={onUpdateForm}
            />
            <DispatchDestinationEditSection
              key={2}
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
        disabled={!uploadedDoc.length || isFileParsing || isSubmitButtonLoading}
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.p16,
          globalStyles.mH16,
          globalStyles.borderRd12,
          {
            backgroundColor:
              !uploadedDoc.length || isFileParsing || isSubmitButtonLoading
                ? colors['lightTheme'].grey
                : colors['lightTheme'].black,
          },
        ]}
        onPress={onSubmitButtonPress}
      >
        {isSubmitButtonLoading ? (
          <ActivityIndicator color={colors['lightTheme'].white} />
        ) : (
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].white,
              },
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
        date={uploadForm['dispatchDate']}
        onDismiss={onCloseDatePicker}
        onConfirm={onConfirmDate}
        saveLabel="apply"
        label="Select Dispatch Date"
      />
    </View>
  );
};
