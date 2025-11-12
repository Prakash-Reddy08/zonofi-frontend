import React, { useEffect, useMemo, useState } from 'react';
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
  InvoiceCard,
  HeaderCard,
  MediaItemView,
  CommonButton,
  isSaveButtonDisabled,
  PaymentInputField,
  useInitializePaymentData,
  useParseImageFile,
  useSavePayment,
  usePaymentEditHandlers,
  ListSkeleton,
  PaymentModalGroup,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import { useParams } from 'react-router-dom';
import {
  dispatch,
  getPaymentCustomerInfo,
  getSelectedItems,
  Invoice,
  PaymentDetailsMap,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { SelectInvoicesModal } from '../select-invoices';

export const PaymentEditScreen: React.FC = () => {
  const { paymentId } = useParams();

  const selectedInvoiceItems = useAppSelector(getSelectedItems);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [uploadedMedia, setUploadedMedia] = useState<FileUploadOutput[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<FileUploadOutput>();
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  const [actionModalState, setActionModalState] = useState({
    isActionOptionsVisible: false,
    isImagePreviewVisible: false,
  });

  const [mediaModalVisibility, setMediaModalVisibility] = useState({
    isMediaActionsVisible: false,
    isMediaUploadVisible: false,
  });

  const [imageParseState, setImageParseState] = useState<{
    shouldParseImage: boolean;
    imageIdToParse?: number;
  }>({
    shouldParseImage: false,
    imageIdToParse: undefined,
  });

  const [saveLoader, setSaveLoader] = useState(false);

  const { handleBackState } = useInitializePaymentData({
    setPaymentDetails,
    setPaymentState,
    setUploadedMedia,
  });

  const { parseImageFile } = useParseImageFile({
    selectedMedia,
    setPaymentState,
    setImageParseState,
    uploadedMedia,
  });

  const { onSavePayment } = useSavePayment({
    paymentDetails,
    paymentId,
    paymentType: paymentState.paymentType,
    uploadedMedia,
    setSaveLoader,
  });

  const { handleFieldChange, onMediaPress, uploadMediaAction, mediaAction } =
    usePaymentEditHandlers({
      setPaymentState,
      setPaymentDetails,
      setUploadedMedia,
      setSelectedMedia,
      selectedMedia,
      uploadedMedia,
      paymentId,
      setMediaModalVisibility,
      setActionModalState,
      setImageParseState,
      parseId: imageParseState?.imageIdToParse,
    });

  useEffect(() => {
    if (imageParseState.shouldParseImage && selectedMedia) {
      parseImageFile(selectedMedia);
    }
  }, [imageParseState.shouldParseImage, selectedMedia]);

  const renderPaymentFields = useMemo(() => {
    const defaultFields = [...defaultPaymentDetails];
    const selectedMode = paymentState?.paymentMode ?? '';

    const selectedModeFields = selectedMode
      ? paymentTypeFields[selectedMode as PaymentModeType]
      : [];

    const paymentModeFields = Array.isArray(selectedModeFields)
      ? [...selectedModeFields]
      : [];

    const narrationIndex = paymentModeFields.findIndex(
      (field) => field?.key === PaymentFieldKeys.NARRATION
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

    return finalPaymentFields.map((field, index) => (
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
    <>
      <ScreenWrapper
        headerProps={{
          title: paymentId ? 'Edit Payment Details' : 'Collect Payment',
          subtitle: paymentCustomerInfo?.customerName,
          leftIcon: {
            onPress: handleBackState,
          },
        }}
      >
        <View className="edit-payment-container">
          {/* upload media */}
          <View>
            <HeaderCard
              title={'UPLOAD PAYMENT RECEIPT'}
              subtitle={
                'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'
              }
            />

            <View className="upload-payment-media">
              <TouchableOpacity
                className="upload-payment-media-pick"
                onPress={() =>
                  setMediaModalVisibility((prev) => ({
                    ...prev,
                    isMediaUploadVisible: true,
                  }))
                }
              >
                <img src={SVGS.UploadFile} alt="Upload icon" />
                <Text className="upload-payment-media-pick--text font-regular">
                  {'Upload'}
                </Text>
              </TouchableOpacity>

              {uploadedMedia?.map((media) => (
                <MediaItemView
                  key={media.lastModified}
                  media={media}
                  onThreeDotPress={(item) => {
                    setSelectedMedia(item);
                    setMediaModalVisibility((prev) => ({
                      ...prev,
                      isMediaActionsVisible: true,
                    }));
                    setActionModalState({
                      isActionOptionsVisible: true,
                      isImagePreviewVisible: false,
                    });
                    setImageParseState((prev) => ({
                      ...prev,
                      shouldParseImage: false,
                    }));
                  }}
                  className={`upload-payment-media-pick--bg ${
                    selectedMedia?.lastModified === media.lastModified
                      ? 'upload-payment-media-pick--selected'
                      : ''
                  }`}
                  leftIcon={
                    imageParseState.imageIdToParse === media.lastModified
                      ? SVGS.CheckGreen
                      : SVGS.ImageFrame
                  }
                  onMediaPress={onMediaPress}
                />
              ))}
            </View>
          </View>

          {/* render payment fields */}
          <View>
            <HeaderCard
              title={'PARSED PAYMENT DETAILS'}
              subtitle={
                'The information below is pre-populated from the uploaded image'
              }
            />

            <View className="payment-details-content">
              {imageParseState.shouldParseImage ? (
                <ListSkeleton height={50} className="list-skeleton-view" />
              ) : (
                renderPaymentFields
              )}
            </View>
          </View>

          {/* select invoice */}
          <View>
            <HeaderCard
              title={'SELECT INVOICES'}
              subtitle={'Link payment to outstanding invoices'}
            />
            <TouchableOpacity
              className="payment-invoice-content"
              onPress={() => setShowInvoiceModal(true)}
            >
              <View className="payment-invoice-content--view">
                <img src={SVGS.InvoiceBlack} />
                <Text className="payment-invoice-content--text font-medium">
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
      </ScreenWrapper>
      <View className="payment-save-button-view">
        <CommonButton
          text={paymentId ? 'Save' : 'Collect Payment'}
          onPress={onSavePayment}
          loading={saveLoader}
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

      <PaymentModalGroup
        selectedMediaItem={selectedMedia}
        isMediaActionModalVisible={mediaModalVisibility.isMediaActionsVisible}
        onCloseMediaActionModal={() =>
          setMediaModalVisibility((prev) => ({
            ...prev,
            isMediaActionsVisible: false,
          }))
        }
        isMediaUploadModalVisible={mediaModalVisibility.isMediaUploadVisible}
        onCloseMediaUploadModal={() =>
          setMediaModalVisibility((prev) => ({
            ...prev,
            isMediaUploadVisible: false,
          }))
        }
        mediaActionState={actionModalState}
        mediaActions={mediaAction}
        uploadMediaActions={uploadMediaAction}
      />

      <SelectInvoicesModal
        open={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
      />
    </>
  );
};
