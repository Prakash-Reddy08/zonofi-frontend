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
  SELLER_WEBAPP_ROUTES,
  InvoiceCard,
  PaymentHeaderCard,
  MediaItemView,
  BottomModal,
  ActionListView,
  CommonButton,
  isSaveButtonDisabled,
  PickerInputCard,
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
  getSelectedItems,
  Invoice,
  MediaItem,
  PaymentDetailsMap,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';

export const PaymentEditScreen: React.FC = () => {
  const navigate = useNavigate();
  const { paymentId } = useParams();

  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>([]);
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  const [showMediaActionModal, setShowMediaActionModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem>();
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
    setPaymentDetails,
    setParseId,
  });

  const { onSavePrices } = useSavePayment({
    paymentDetails,
    paymentId,
    paymentType: paymentState.paymentType,
    uploadedMedia,
    setSaveLoader,
  });

  const {
    handleFieldChange,
    handleFileSelect,
    onMediaPress,
    uploadMediaAction,
    mediaAction,
    galleryRef,
    cameraRef,
  } = usePaymentEditHandlers({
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
          {parseImage ? (
            <ListSkeleton />
          ) : (
            <View className="payment-details-content">
              {renderPaymentFields}
            </View>
          )}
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
          imageSrc={selectedMedia?.path}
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

      <PickerInputCard
        galleryInputRef={galleryRef}
        cameraInputRef={cameraRef}
        onChange={handleFileSelect}
        multiple
      />
    </ScreenWrapper>
  );
};
