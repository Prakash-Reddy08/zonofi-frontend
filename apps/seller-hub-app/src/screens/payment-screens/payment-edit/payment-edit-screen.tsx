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

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const paymentData: PaymentDetailsState = useAppSelector(
    getEditPaymentDetails
  );
  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  const galleryRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<HTMLInputElement | null>(null);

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

  const [publishToBot, publishToBotRes] = usePublishToBotMutation();
  const [deleteFile] = useLazyDeleteDocumentQuery();
  const [uploadDocument] = useUploadDocumentsMutation();
  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();

  useEffect(() => {
    if (paymentData?.paymentDetails?.length > 0) {
      const initialData: PaymentDetailsMap = {};

      paymentData.paymentDetails.forEach((field) => {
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
      isEmpty(selectedInvoiceItems) &&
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
    setPaymentDetails((prev) => {
      const updated = { ...prev, [key]: value };
      if (key === PaymentFieldKeys.PAYMENT_MODE) {
        const mode = value as PaymentModeType;

        const newModeFields = paymentTypeFields[mode] || [];
        const updatedDetails: PaymentDetailsMap = {};

        [...defaultPaymentDetails, ...newModeFields].forEach((field) => {
          updatedDetails[field.key] = updated[field.key] ?? '';
        });

        return updatedDetails;
      }

      return updated;
    });

    if (key === PaymentFieldKeys.PAYMENT_MODE) {
      setPaymentState((prev) => ({
        ...prev,
        paymentMode: value as PaymentModeType,
      }));
    }
  }, []);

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

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newMedia: MediaItem[] = Array.from(files).map((file, index) => ({
        id: Date.now() + index,
        name: file.name,
        path: URL.createObjectURL(file),
        mime: file.type,
      }));

      setUploadedMedia((prev) => [...prev, ...newMedia]);
    }

    setShowUploadActionModal(false);
    event.target.value = '';
  };

  const onMediaPress = (media: MediaItem) => {
    setSelectedMedia(media);
    setParseImage(true);
  };

  const createPaymentPayload = () => {
    const paymentDate = convertToISTDateTime(
      String(paymentDetails.paymentDate ?? ''),
      String(paymentDetails.paymentTime ?? '')
    );

    const paymentMode = getPaymentModeKey(String(paymentDetails?.paymentMode));

    const payload: CreatePaymentTransactionRequest = {
      sellerWorkspaceId: sellerWorkspaceId,
      inviteId: sanitizeValue(paymentCustomerInfo?.inviteId),
      createdBy: paymentCustomerInfo?.createdBy,
      paymentDate: paymentDate,
      paymentMode: paymentMode,
      amountPaid: Number(paymentDetails.amountPaid),
      doctype: 'PYMNT',
      currencyCode: 'INR',
      paymentTransactionId: paymentId,
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentState.paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      instrumentNumber: sanitizeValue(paymentDetails?.instrumentNumber),
      cardNumber: sanitizeValue(paymentDetails?.cardNumber),
      cardType: sanitizeValue(paymentDetails?.cardType),
      paymentProvider: sanitizeValue(paymentDetails?.paymentProvider),
      narration: sanitizeValue(paymentDetails?.narration),
    };

    if (selectedInvoiceItems && selectedInvoiceItems.length > 0) {
      payload.invoices = selectedInvoiceItems.map((invoice) => ({
        docNumber: invoice?.docNumber,
      }));
    }

    return payload;
  };

  const onSavePrices = async () => {
    const payload = createPaymentPayload();
    await createPaymentTransaction(payload);
  };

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

  const uploadPaymentDocuments = async (id: string) => {
    try {
      const filesToUpload = uploadedMedia.filter(
        (file) => !file.path.startsWith('https://')
      );
      if (filesToUpload.length === 0) return;

      const maxSequenceNo = uploadedMedia
        .filter((file) => file.path.startsWith('https://'))
        .reduce((max, file) => {
          const sequenceMatch = file.name.match(/^(\d+)\//);
          if (sequenceMatch) {
            const currentSeq = parseInt(sequenceMatch[1], 10);
            return Math.max(max, isNaN(currentSeq) ? 0 : currentSeq);
          }
          return max;
        }, 0);

      const uploadPromises = filesToUpload.map(async (item, index) => {
        const sequenceNo = (maxSequenceNo + index + 1).toString();
        const response = await uploadDocument({
          workspaceId: sellerWorkspaceId,
          documentType: 'payment',
          entityId: id,
          mimeType: item?.mime || 'image/jpeg',
          subType: 'transactions',
          sequenceNo: sequenceNo,
        }).unwrap();

        const fileData = await urlToFile(item?.path);

        if (response?.presignedUrl && fileData) {
          await UploadToS3(response.presignedUrl, {
            uri: fileData,
            type: item?.mime || 'image/jpeg',
          });
        }
      });

      await Promise.all(uploadPromises);
    } catch (error) {
      if (!isEmpty(error)) {
        setTimeout(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: 'Failed to upload file(s)',
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
        }, 100);
      }
    }
  };

  const onParsePress = (media: MediaItem) => {
    setSelectedMedia(media);
    setParseImage(true);
    setShowMediaActionModal(false);
  };

  const onDeletePress = async (media: MediaItem) => {
    const updatedMediaList = uploadedMedia.filter(
      (item) => item.id !== media.id
    );
    setUploadedMedia(updatedMediaList);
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

    if (media.id === parseId) {
      setPaymentState((prev) => ({
        ...prev,
        selectedPaymentMode: null,
      }));
      setPaymentDetails(
        defaultPaymentDetails.reduce((acc, field) => {
          acc[field.key] = '';
          return acc;
        }, {} as PaymentDetailsMap)
      );
    }
    setShowUploadActionModal(false);
  };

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
      onPress: () => onParsePress?.(selectedMedia as MediaItem),
    },
    {
      icon: SVGS.DeleteIcon,
      text: 'Delete',
      textClass: 'text-red',
      onPress: () => onDeletePress?.(selectedMedia as MediaItem),
    },
  ];

  const uploadMediaAction = [
    {
      icon: SVGS.ImageFrame,
      text: 'Choose from Photos',
      textClass: 'text-black',
      onPress: () => {
        galleryRef.current?.click();
      },
    },
    {
      icon: SVGS.CameraIcon,
      text: 'Take Photo',
      textClass: 'text-black',
      onPress: () => {
        cameraRef.current?.click();
      },
    },
  ];

  const parseImageFile = async (media: MediaItem) => {
    const formData = new FormData();
    const file = await urlToFile(media.path);

    const activity = {
      type: 'upload',
      intent: 'payment',
      conversation: { id: uuidv4() },
      workspaceId: sellerWorkspaceId,
      text: 'Payment',
      isParse: true,
    };
    formData.append('activity', JSON.stringify(activity));
    formData.append('file', file);
    publishToBot({
      sellerWorkspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (parseImage && selectedMedia) {
      // parseImageFile(selectedMedia);
    }
  }, [parseImage, selectedMedia]);

  useEffect(() => {
    if (publishToBotRes.isSuccess && publishToBotRes.data) {
      if (publishToBotRes.data?.paymentMode) {
        const { data } = publishToBotRes;
        const modeKey = Object.keys(PaymentModeType).find(
          (key) => key === data.paymentMode.toUpperCase()
        ) as keyof typeof PaymentModeType;
        const mode = PaymentModeType[modeKey];
        setPaymentState((prev) => ({
          ...prev,
          selectedPaymentMode: mode as PaymentModeType,
          paymentType: data.paymentType,
        }));

        const allFields = [
          ...defaultPaymentDetails,
          ...(paymentTypeFields[mode] || []),
        ];

        const extractedData: Record<string, string> = {};
        allFields.forEach((field) => {
          const value = data[field.key];

          switch (field.key) {
            case PaymentFieldKeys.PAYMENT_MODE:
              extractedData[field.key] = mode;
              break;

            case PaymentFieldKeys.PAYMENT_REFERENCE_CODE:
              extractedData[field.key] = data?.[field.key]
                ? data[field.key]
                : String(Date.now());
              break;
            case PaymentFieldKeys.AMOUNT_PAID:
              if (value) {
                extractedData[field.key] = String(value).replace(/^₹\s?/, '');
              }
              break;

            case PaymentFieldKeys.PAYMENT_DATE:
              if (value && value !== 'Invalid Date') {
                const parsed = moment(value, ['DD/MM/YYYY', 'YYYY-MM-DD']);
                extractedData[field.key] = parsed.isValid()
                  ? parsed.format('DD/MM/YYYY')
                  : '';
              } else {
                extractedData[field.key] = '';
              }
              break;

            case PaymentFieldKeys.PAYMENT_TIME:
              if (value) {
                const normalized = String(value).trim().toUpperCase();
                const parsed = dayjs(normalized, [
                  'HH:mm',
                  'h:mm A',
                  'hh:mm A',
                ]);
                extractedData[field.key] = parsed.isValid()
                  ? parsed.format('HH:mm')
                  : '';
              } else {
                extractedData[field.key] = '';
              }
              break;
            default:
              extractedData[field.key] = value ?? '';
          }
        });

        setPaymentDetails(extractedData);
        setParseId(selectedMedia?.id as number);
        setParseImage(false);
      } else {
        dispatch(
          showToast({
            message: 'Unable to parse, try again',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
        setParseImage(false);
      }
    } else if (publishToBotRes.isError) {
      dispatch(
        showToast({
          message: 'Unable to parse, try again',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
      setParseImage(false);
    }
  }, [publishToBotRes]);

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
