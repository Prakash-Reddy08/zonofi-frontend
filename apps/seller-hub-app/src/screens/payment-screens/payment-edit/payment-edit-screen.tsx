import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import './payment-edit-screen.scss';
import {
  SVGS,
  View,
  Text,
  TouchableOpacity,
  defaultPaymentDetails,
  PaymentFieldKeys,
  paymentTypeFields,
  PaymentModeType,
  SELLER_WEBAPP_ROUTES,
  InvoiceCard,
  PaymentHeaderCard,
  MediaItemView,
  CommonModal,
  ActionListView,
  CommonButton,
  isSaveButtonDisabled,
  PickerInputCard,
  PaymentInputField,
  convertToISTDateTime,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate, useParams } from 'react-router-dom';
import {
  clearSelectedItemsMap,
  CreatePaymentTransactionRequest,
  dispatch,
  ErrorVariants,
  getEditPaymentDetails,
  getPaymentCustomerInfo,
  getSelectedItems,
  getSellerWorkspaceId,
  Invoice,
  MediaItem,
  PaymentDetailsMap,
  PaymentDetailsState,
  showToast,
  updateSelectedItemsMap,
  useAppSelector,
  useCreatePaymentTransactionMutation,
  useLazyDeleteDocumentQuery,
  usePublishToBotMutation,
  useUploadDocumentsMutation,
} from '@zonofi/zono-money-store';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { isEmpty } from 'lodash';
import dayjs from 'dayjs';
import moment from 'moment';
import { UploadToS3 } from '@zonofi/common/functions/s3-upload';
import { usePaymentDetails } from './hooks/usePaymentDetails';
import { usePaymentMedia } from './hooks/usePaymentMedia';
import { usePaymentTransaction } from './hooks/usePaymentTransaction';
import { usePaymentInvoices } from './hooks/usePaymentInvoices';

async function urlToFile(url: string) {
  const response = await axios.get(url, {
    method: 'get',
    responseType: 'blob',
  });
  return response.data;
}

const getPaymentModeKey = (value: string) => {
  const entry = Object.entries(PaymentModeType).find(
    ([key, val]) => val === value
  );
  return entry ? entry[0] : value;
};

export const sanitizeValue = (value: string | number | undefined) => {
  if (value === undefined || value === 'undefined') return '';
  if (typeof value === 'number') return String(value);
  return value;
};

export const PaymentEditScreen: React.FC = () => {
  const navigate = useNavigate();
  const { paymentId } = useParams();

  // Store selectors
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  // Mutations
  const [publishToBot, publishToBotRes] = usePublishToBotMutation();
  const [deleteFile] = useLazyDeleteDocumentQuery();
  const [uploadDocument] = useUploadDocumentsMutation();
  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();

  // Payment details and state
  const {
    paymentDetails,
    setPaymentDetails,
    paymentState,
    setPaymentState,
    handleFieldChange,
    paymentData,
    selectedInvoiceItems,
  } = usePaymentDetails();

  // Media logic
  const {
    galleryRef,
    cameraRef,
    uploadedMedia,
    setUploadedMedia,
    showMediaActionModal,
    setShowMediaActionModal,
    selectedMedia,
    setSelectedMedia,
    modalActionState,
    setModalActionState,
    showUploadActionModal,
    setShowUploadActionModal,
    parseImage,
    setParseImage,
    handleFileSelect,
    onMediaPress,
    onParsePress,
    onDeletePress,
    mediaAction,
    uploadMediaAction,
  } = usePaymentMedia({
    sellerWorkspaceId,
    paymentId,
    uploadedMediaInit: paymentData?.paymentMedia || [],
    onDeleteFile: async (media: any) => {
      if (media.path.startsWith('https://')) {
        const fileNameParts = media.name.split('/');
        const sequenceNo = fileNameParts[0];
        await deleteFile({
          workspaceId: sellerWorkspaceId,
          documentType: 'payment',
          subType: 'transactions',
          entityId: paymentId as string,
          sequenceNo: sequenceNo,
        });
      }
    },
  });

  // Transaction logic
  const { createPaymentPayload, onSavePrices, uploadPaymentDocuments } =
    usePaymentTransaction({
      paymentDetails,
      paymentState,
      selectedInvoiceItems,
      sellerWorkspaceId,
      paymentCustomerInfo,
      paymentId,
      convertToISTDateTime,
      getPaymentModeKey,
      sanitizeValue,
      createPaymentTransaction,
      uploadDocument,
      UploadToS3,
      urlToFile,
      dispatch,
      showToast,
      ErrorVariants,
      isEmpty,
      setUploadedMedia,
      uploadedMedia,
    });

  // Invoice logic
  const { onDeleteInvoice, clearInvoices } = usePaymentInvoices({
    selectedInvoiceItems,
    dispatch,
    updateSelectedItemsMap,
    clearSelectedItemsMap,
  });

  // Define handleBackState using the invoice hook
  const handleBackState = () => {
    clearInvoices();
    navigate(-1);
  };

  // Get parseId from useState or usePaymentMedia if needed
  // For now, use a local state for parseId
  const [parseId, setParseId] = useState<number>();

  useEffect(() => {
    if (paymentData?.paymentDetails?.length > 0) {
      const initialData: any = {};
      paymentData.paymentDetails.forEach((field: any) => {
        let value = field.value ?? '';
        switch (field.key) {
          case PaymentFieldKeys.PAYMENT_DATE:
            if (typeof value === 'string' && value !== 'Invalid Date') {
              initialData[field.key] = value;
            }
            break;
          case PaymentFieldKeys.PAYMENT_TIME:
            if (typeof value === 'string') {
              const parsed = dayjs(value, ['h:mm A', 'H:mm']);
              value = parsed.isValid() ? parsed.format('HH:mm') : value;
            }
            break;
          case PaymentFieldKeys.AMOUNT_PAID:
            if (typeof value === 'string') {
              value = value.replace(/^₹\s?/, '');
            }
            break;
          default:
            break;
        }
        initialData[field.key] = value;
      });
      setPaymentDetails(initialData);
      const modeField = paymentData.paymentDetails.find(
        (field: any) => field.key === PaymentFieldKeys.PAYMENT_MODE
      );
      if (modeField?.value) {
        setPaymentState((prev: any) => ({
          ...prev,
          paymentMode: modeField.value as PaymentModeType,
        }));
      }
    }
    if (
      isEmpty(selectedInvoiceItems) &&
      paymentData?.paymentInvoice?.length > 0
    ) {
      paymentData.paymentInvoice.forEach((invoice: any, index: any) => {
        dispatch(updateSelectedItemsMap(invoice));
      });
    }
    if (paymentData?.paymentMedia?.length > 0) {
      setUploadedMedia(paymentData.paymentMedia);
    }
  }, [paymentData]);

  useEffect(() => {
    if (
      createPaymentTransactionResponse.isSuccess &&
      createPaymentTransactionResponse.data
    ) {
      if (uploadedMedia.length > 0) {
        uploadPaymentDocuments(createPaymentTransactionResponse.data?.id);
      }
    }
  }, [createPaymentTransactionResponse]);

  const renderPaymentFields = useMemo(() => {
    const defaultFields = [...defaultPaymentDetails];

    const paymentModeFields =
      paymentState.paymentMode && paymentTypeFields[paymentState.paymentMode]
        ? [...paymentTypeFields[paymentState.paymentMode]]
        : [];

    const narrationIndex = paymentModeFields.findIndex(
      (field: any) => field?.key === PaymentFieldKeys.NARRATION
    );

    const narrationField =
      narrationIndex >= 0
        ? paymentModeFields.splice(narrationIndex, 1)[0]
        : null;

    const finalPaymentFields = [
      ...defaultFields,
      ...paymentModeFields,
      ...(narrationField ? [narrationField] : []),
    ];

    return finalPaymentFields.map((field: any, index: any) => (
      <View key={`${field.key}-${index}`}>
        <PaymentInputField
          field={field}
          value={paymentDetails[field.key]}
          onChange={handleFieldChange}
          index={index}
        />
      </View>
    ));
  }, [paymentState.paymentMode, paymentDetails, handleFieldChange]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Edit Payment Details',
        onLeftPress: handleBackState,
        leftIcon: SVGS.BackArrow,
      }}
    >
      <View className="edit-payment-container">
        {/* upload media */}
        <View>
          <PaymentHeaderCard
            title={'UPLOAD PAYMENT RECEIPT'}
            subtitle={
              'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'
            }
          />

          <View className="upload-payment-media">
            <TouchableOpacity
              className="upload-payment-media-pick"
              onPress={() => setShowUploadActionModal(true)}
            >
              <img src={SVGS.UploadFile} alt="Upload icon" />
              <Text className="upload-payment-media-pick--text font-regular">
                {'Upload'}
              </Text>
            </TouchableOpacity>

            {uploadedMedia?.map((media) => (
              <MediaItemView
                key={media.id}
                media={media}
                onThreeDotPress={(item) => {
                  setSelectedMedia(item);
                  setShowMediaActionModal(true);
                  setModalActionState({
                    showActionOption: true,
                    showImage: false,
                  });
                  setParseImage(false);
                }}
                className={`upload-payment-media-pick--bg ${
                  selectedMedia?.id === media.id
                    ? 'upload-payment-media-pick--selected'
                    : ''
                }`}
                leftIcon={
                  parseId === media.id ? SVGS.CheckGreen : SVGS.ImageFrame
                }
                onMediaPress={onMediaPress}
              />
            ))}
          </View>
        </View>

        {/* render payment fields */}
        <View>
          <PaymentHeaderCard
            title={'PARSED PAYMENT DETAILS'}
            subtitle={
              'The information below is pre-populated from the uploaded image'
            }
          />
          <View className="payment-details-content">{renderPaymentFields}</View>
        </View>

        {/* select invoice */}
        <View>
          <PaymentHeaderCard
            title={'SELECT INVOICES'}
            subtitle={'Link payment to outstanding invoices'}
          />
          <TouchableOpacity
            className="payment-invoice-content"
            onPress={() => navigate(SELLER_WEBAPP_ROUTES.SELECT_INVOICES)}
          >
            <View className="payment-invoice-content--view">
              <img src={SVGS.InvoiceBlack} />
              <Text className="payment-invoice-content--text font-regular">
                {'Select Invoices'}
              </Text>
            </View>
            <RightArrow />
          </TouchableOpacity>

          {selectedInvoiceItems?.length > 0 && (
            <View className="payment-invoice-list-content">
              {selectedInvoiceItems.map((invoiceItem: Invoice) => (
                <InvoiceCard
                  key={invoiceItem.id}
                  invoiceItem={invoiceItem}
                  showDeletion
                  onDeletePress={(item) =>
                    dispatch(updateSelectedItemsMap(item))
                  }
                  isDisable
                />
              ))}
            </View>
          )}
        </View>
      </View>
      <View className="payment-save-button-view">
        <CommonButton
          text="Save"
          onPress={onSavePrices}
          loading={false}
          spinnerColor={'white'}
          disabled={isSaveButtonDisabled(
            paymentDetails,
            paymentDetails?.paymentMode as PaymentModeType
          )}
          buttonStyle={
            isSaveButtonDisabled(
              paymentDetails,
              paymentDetails?.paymentMode as PaymentModeType
            )
              ? 'disabled-button-style'
              : ''
          }
        />
      </View>

      <CommonModal
        isVisible={showMediaActionModal}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={() => setShowMediaActionModal(false)}
        onRightAction={() => setShowMediaActionModal(false)}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView
          actions={mediaAction}
          shouldShowImage={modalActionState.showImage}
          imageSrc={selectedMedia?.path}
        />
      </CommonModal>

      <CommonModal
        isVisible={showUploadActionModal}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={() => setShowUploadActionModal(false)}
        onRightAction={() => setShowUploadActionModal(false)}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView actions={uploadMediaAction} />
      </CommonModal>

      <PickerInputCard
        galleryInputRef={galleryRef}
        cameraInputRef={cameraRef}
        onChange={handleFileSelect}
        multiple
      />
    </ScreenWrapper>
  );
};
