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
  PaymentHeaderCard,
  MediaItemView,
  BottomModal,
  ActionListView,
  CommonButton,
  isSaveButtonDisabled,
  PaymentInputField,
  useInitializePaymentData,
  useParseImageFile,
  useSavePayment,
  usePaymentEditHandlers,
  ListSkeleton,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate, useParams } from 'react-router-dom';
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
  const navigate = useNavigate();
  const { paymentId } = useParams();

  const selectedInvoiceItems = useAppSelector(getSelectedItems);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [uploadedMedia, setUploadedMedia] = useState<FileUploadOutput[]>([]);
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  const [showMediaActionModal, setShowMediaActionModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<FileUploadOutput>();
  const [modalActionState, setModalActionState] = useState({
    showActionOption: false,
    showImage: false,
  });
  const [showUploadActionModal, setShowUploadActionModal] = useState(false);
  const [parseImage, setParseImage] = useState(false);
  const [parseId, setParseId] = useState<number>();
  const [saveLoader, setSaveLoader] = useState(false);

  const { handleBackState } = useInitializePaymentData({
    setPaymentDetails,
    setPaymentState,
    setUploadedMedia,
  });

  const { parseImageFile } = useParseImageFile({
    setParseImage,
    selectedMedia,
    setPaymentState,
    setParseId,
  });

  const { onSavePrices } = useSavePayment({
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
      setShowUploadActionModal,
      setSelectedMedia,
      setParseImage,
      setShowMediaActionModal,
      setModalActionState,
      selectedMedia,
      uploadedMedia,
      paymentId,
      parseId,
    });

  useEffect(() => {
    if (parseImage && selectedMedia) {
      parseImageFile(selectedMedia);
    }
  }, [parseImage, selectedMedia]);

  const renderPaymentFields = useMemo(() => {
    const defaultFields = [...defaultPaymentDetails];

    const paymentModeFields =
      paymentState.paymentMode && paymentTypeFields[paymentState.paymentMode]
        ? [...paymentTypeFields[paymentState.paymentMode]]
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
    <ScreenWrapper
      headerProps={{
        title: paymentId ? 'Edit Payment Details' : 'Collect Payment',
        subtitle: paymentCustomerInfo?.customerName,
        onLeftPress: handleBackState,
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
                key={media.lastModified}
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
                  selectedMedia?.lastModified === media.lastModified
                    ? 'upload-payment-media-pick--selected'
                    : ''
                }`}
                leftIcon={
                  parseId === media.lastModified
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
          <PaymentHeaderCard
            title={'PARSED PAYMENT DETAILS'}
            subtitle={
              'The information below is pre-populated from the uploaded image'
            }
          />

          <View className="payment-details-content">
            {parseImage ? (
              <ListSkeleton height={50} className="list-skeleton-view" />
            ) : (
              renderPaymentFields
            )}
          </View>
        </View>

        {/* select invoice */}
        <View>
          <PaymentHeaderCard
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
      <View className="payment-save-button-view">
        <CommonButton
          text={paymentId ? 'Save' : 'Collect Payment'}
          onPress={onSavePrices}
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

      <BottomModal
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
          imageSrc={selectedMedia?.uri as string}
        />
      </BottomModal>

      <BottomModal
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
      </BottomModal>

      <SelectInvoicesModal
        open={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
      />
    </ScreenWrapper>
  );
};
