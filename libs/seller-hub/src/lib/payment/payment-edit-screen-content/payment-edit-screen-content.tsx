import React from 'react';
import {
  CommonButton,
  HeaderCard,
  ListSkeleton,
  MediaItemView,
} from '../../components';
import { TouchableOpacity } from '../../common';
import { usePaymentEditHandlers } from '../hooks';
import { InvoiceCard } from '../../invoice';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';
import {
  FileUploadOutput,
  Invoice,
  PaymentDetailsMap,
  dispatch,
  getSelectedItems,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';
import { PaymentModalGroup } from '../payment-modal';
import { PaymentModeType } from '../../constants';
import { useParams } from 'react-router-dom';
import { isSaveButtonDisabled } from '../helper';
import './payment-edit-screen-content.scss';

interface PaymentEditScreenContentProps {
  showInvoiceModal?: boolean;
  setShowInvoiceModal?: React.Dispatch<React.SetStateAction<boolean>>;
  paymentDetails: PaymentDetailsMap;
  setPaymentDetails: React.Dispatch<React.SetStateAction<PaymentDetailsMap>>;
  paymentState: {
    paymentMode: PaymentModeType | null;
    paymentType: string;
  };
  setPaymentState: React.Dispatch<
    React.SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  uploadedMedia: FileUploadOutput[];
  setUploadedMedia: React.Dispatch<React.SetStateAction<FileUploadOutput[]>>;
}
export const PaymentEditScreenContent: React.FC<
  PaymentEditScreenContentProps
> = ({
  showInvoiceModal = false,
  setShowInvoiceModal = () => {},
  paymentDetails,
  setPaymentDetails,
  paymentState,
  setPaymentState,
  uploadedMedia,
  setUploadedMedia,
}) => {
  const { paymentId } = useParams();

  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  const {
    onMediaPress,
    uploadMediaAction,
    setSelectedMedia,
    selectedMedia,
    setMediaModalVisibility,
    setActionModalState,
    setImageParseState,
    saveLoader,
    onSavePayment,
    mediaModalVisibility,
    actionModalState,
    imageParseState,
    mediaAction,
    renderPaymentFields,
  } = usePaymentEditHandlers({
    paymentDetails,
    setPaymentDetails,
    paymentState,
    setPaymentState,
    uploadedMedia,
    setUploadedMedia,
  });

  return (
    <>
      <div className="edit-payment-container">
        {/* upload media */}
        <div className="payment-upload-media-container">
          <HeaderCard
            title={'UPLOAD PAYMENT RECEIPT'}
            subtitle={
              'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'
            }
          />

          <div className="upload-payment-media">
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
              <span className="upload-payment-media-pick--text font-regular">
                {'Upload'}
              </span>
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
          </div>
        </div>

        {/* render payment fields */}
        <div className="payment-field-container">
          <HeaderCard
            title={'PARSED PAYMENT DETAILS'}
            subtitle={
              'The information below is pre-populated from the uploaded image'
            }
          />

          <div className="payment-details-content">
            {imageParseState.shouldParseImage ? (
              <ListSkeleton height={50} className="list-skeleton-view" />
            ) : (
              renderPaymentFields
            )}
          </div>
        </div>

        {/* select invoice */}
        <div className="payement-invoice-container">
          <HeaderCard
            title={'SELECT INVOICES'}
            subtitle={'Link payment to outstanding invoices'}
          />
          <TouchableOpacity
            className="payment-invoice-content"
            onPress={() => setShowInvoiceModal(true)}
          >
            <div className="payment-invoice-content--view">
              <img src={SVGS.InvoiceBlack} alt="invoice back icon" />
              <span className="payment-invoice-content--text font-medium">
                {'Select Invoices'}
              </span>
            </div>
            <RightArrow />
          </TouchableOpacity>

          {selectedInvoiceItems?.length > 0 && (
            <div className="payment-invoice-list-content">
              {selectedInvoiceItems.map((invoiceItem: Invoice) => (
                <InvoiceCard
                  key={invoiceItem.id}
                  invoiceItem={invoiceItem}
                  showDeletion
                  onDeletePress={(item) =>
                    dispatch(updateSelectedItemsMap(item))
                  }
                  isDisable
                  showShare={false}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="payment-save-button-view">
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
      </div>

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
    </>
  );
};
