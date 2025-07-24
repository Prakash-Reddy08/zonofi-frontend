import React, { useMemo, useState, useCallback, useEffect } from 'react';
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
  Divider,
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
  clearSelectedItemsMap,
  dispatch,
  FieldState,
  getEditPaymentDetails,
  getSelectedItems,
  Invoice,
  MediaItem,
  PaymentDetailsMap,
  PaymentDetailsState,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';
import { isEmpty } from 'lodash';

export const PaymentEditScreen: React.FC = () => {
  const navigate = useNavigate();
  const paymentData: PaymentDetailsState = useAppSelector(
    getEditPaymentDetails
  );
  const selctedInvoiceItems = useAppSelector(getSelectedItems);

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>([]);
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  const handleBackState = () => {
    dispatch(clearSelectedItemsMap());
    navigate(-1);
  };

  useEffect(() => {
    const handleWindowBack = () => {
      handleBackState();
    };

    window.addEventListener('popstate', handleWindowBack);
    return () => {
      window.removeEventListener('popstate', handleWindowBack);
    };
  }, []);

  useEffect(() => {
    if (paymentData?.paymentDetails?.length > 0) {
      const initialData: PaymentDetailsMap = {};

      paymentData.paymentDetails.forEach((field) => {
        let value = field.value ?? '';

        switch (field.key) {
          case PaymentFieldKeys.PAYMENT_DATE:
            if (typeof value === 'string') {
              const [day, month, year] = value.split('/');
              value = `${year}-${month}-${day}`;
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
        (field) => field.key === PaymentFieldKeys.PAYMENT_MODE
      );
      if (modeField?.value) {
        setPaymentState((prev) => ({
          ...prev,
          paymentMode: modeField.value as PaymentModeType,
        }));
      }
    }

    if (
      isEmpty(selctedInvoiceItems) &&
      paymentData?.paymentInvoice?.length > 0
    ) {
      paymentData.paymentInvoice.forEach((invoice, index) => {
        dispatch(updateSelectedItemsMap(invoice));
      });
    }

    if (paymentData?.paymentMedia?.length > 0) {
      setUploadedMedia(paymentData.paymentMedia);
    }
  }, [paymentData]);

  const handleFieldChange = useCallback((key: string, value: any) => {
    setPaymentDetails((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (key === PaymentFieldKeys.PAYMENT_MODE) {
      setPaymentState((prev) => ({
        ...prev,
        paymentMode: value as PaymentModeType,
      }));
    }
  }, []);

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

  const [showMediaActionModal, setShowMediaActionModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem>();
  const [modalActionState, setModalActionState] = useState({
    showActionOption: false,
    showImage: false,
  });
  const [showUploadActionModal, setShowUploadActionModal] = useState(false);

  const mediaAction = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: () => {
        setModalActionState({ showActionOption: false, showImage: true });
      },
    },
    {
      icon: SVGS.ParseIcon,
      text: 'Parse',
      textClass: 'text-black',
      onPress: () => {},
    },
    {
      icon: SVGS.DeleteIcon,
      text: 'Delete',
      textClass: 'text-red',
      onPress: () => {},
    },
  ];

  const uploadMediaAction = [
    {
      icon: SVGS.ImageFrame,
      text: 'Choose from Photos',
      textClass: 'text-black',
      onPress: () => {},
    },
    {
      icon: SVGS.CameraIcon,
      text: 'Take Photo',
      textClass: 'text-black',
      onPress: () => {},
    },
  ];

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Edit Payment Details',
        onLeftPress: handleBackState,
        leftIcon: SVGS.BackArrow,
      }}
    >
      <View className="edit-payment-container">
        {/* media */}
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

        {/* invoice */}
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
        <View
          className={`media-action-container ${
            modalActionState.showImage && 'show-image'
          }`}
        >
          <View className="media-action-inner">
            {modalActionState.showActionOption ? (
              mediaAction.map((item, index) => (
                <React.Fragment key={index}>
                  <TouchableOpacity
                    className="media-action-view"
                    onPress={item.onPress}
                  >
                    <img src={item.icon} />
                    <Text
                      className={`media-action-view--text font-regular ${item.textClass}`}
                    >
                      {item.text}
                    </Text>
                  </TouchableOpacity>
                  {index < mediaAction.length - 1 && <Divider />}
                </React.Fragment>
              ))
            ) : (
              <img
                src={selectedMedia?.path}
                className="media-action-modal-image"
              />
            )}
          </View>
        </View>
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
        <View className={`media-action-container`}>
          <View className="media-action-inner">
            {uploadMediaAction.map((item, index) => (
              <React.Fragment key={index}>
                <TouchableOpacity
                  className="media-action-view"
                  onPress={item.onPress}
                >
                  <img src={item.icon} width={20} height={20} />
                  <Text
                    className={`media-action-view--text font-regular ${item.textClass}`}
                  >
                    {item.text}
                  </Text>
                </TouchableOpacity>
                {index < mediaAction.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </View>
        </View>
      </CommonModal>
    </ScreenWrapper>
  );
};
