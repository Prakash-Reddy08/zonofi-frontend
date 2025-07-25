import React, { useMemo, useCallback } from 'react';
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
  initialPaymentModeData,
  SELLER_WEBAPP_ROUTES,
  InvoiceCard,
  PaymentHeaderCard,
  MediaItemView,
  CommonModal,
  ActionListView,
  CommonButton,
  isSaveButtonDisabled,
  PickerInputCard,
  usePaymentEditDetails,
  useMediaUpload,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';
import {
  dispatch,
  FieldState,
  Invoice,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';

export const PaymentEditScreen: React.FC = () => {
  const navigate = useNavigate();

  const {
    paymentDetails,
    uploadedMedia,
    paymentState,
    selctedInvoiceItems,
    handleFieldChange,
    setUploadedMedia,
    handleBackState,
  } = usePaymentEditDetails();

  const {
    galleryRef,
    cameraRef,
    showMediaActionModal,
    setShowMediaActionModal,
    selectedMedia,
    setSelectedMedia,
    modalActionState,
    setModalActionState,
    showUploadActionModal,
    setShowUploadActionModal,
    handleFileSelect,
    mediaAction,
    uploadMediaAction,
    onMediaPress,
    onSavePrices,
  } = useMediaUpload(setUploadedMedia);

  const renderInputField = useCallback(
    (item: FieldState, index: number) => {
      const currentValue = paymentDetails[item.key] ?? '';
      const label = `${item.label}${item?.required ? '*' : ''} `;

      switch (item.type) {
        case 'dropdown':
          return (
            <TextField
              key={`${item.key}-${index}`}
              select
              label={label}
              value={currentValue}
              onChange={(e) => handleFieldChange(item.key, e.target.value)}
              fullWidth
              margin="normal"
              variant="outlined"
            >
              {initialPaymentModeData.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          );

        case 'date':
          return (
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              key={`${item.key}-${index}`}
            >
              <DatePicker
                label={label}
                value={currentValue ? dayjs(currentValue) : null}
                onChange={(newValue) =>
                  handleFieldChange(
                    item.key,
                    newValue?.format('YYYY-MM-DD') ?? ''
                  )
                }
                slotProps={{
                  textField: {
                    fullWidth: true,
                    margin: 'normal',
                    variant: 'outlined',
                  },
                }}
              />
            </LocalizationProvider>
          );

        case 'time':
          return (
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              key={`${item.key}-${index}`}
            >
              <TimePicker
                label={label}
                value={currentValue ? dayjs(currentValue, 'HH:mm') : null}
                onChange={(newValue) =>
                  handleFieldChange(item.key, newValue?.format('HH:mm') ?? '')
                }
                slotProps={{
                  textField: {
                    fullWidth: true,
                    margin: 'normal',
                    variant: 'outlined',
                  },
                }}
              />
            </LocalizationProvider>
          );

        default:
          return (
            <TextField
              key={`${item.key}-${index}`}
              label={label}
              value={currentValue}
              onChange={(e) => handleFieldChange(item.key, e.target.value)}
              fullWidth
              margin="normal"
              variant="outlined"
              InputProps={{
                startAdornment:
                  item.key === PaymentFieldKeys.AMOUNT_PAID ? (
                    <span style={{ marginRight: 2 }}>{item.prefix}</span>
                  ) : undefined,
              }}
            />
          );
      }
    },
    [paymentDetails, handleFieldChange]
  );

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
        {renderInputField(field, index)}
      </View>
    ));
  }, [paymentState.paymentMode, renderInputField]);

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
                }}
                className={`upload-payment-media-pick--bg ${
                  selectedMedia?.id === media.id
                    ? 'upload-payment-media-pick--selected'
                    : ''
                }`}
                leftIcon={
                  selectedMedia?.id === media.id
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

          {selctedInvoiceItems?.length > 0 && (
            <View className="payment-invoice-list-content">
              {selctedInvoiceItems.map((invoiceItem: Invoice) => (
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
          text="Save Prices"
          onPress={onSavePrices}
          loading={false}
          spinnerColor={'white'}
          disabled={isSaveButtonDisabled(
            paymentDetails,
            paymentDetails?.paymentMode as PaymentModeType
          )}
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
