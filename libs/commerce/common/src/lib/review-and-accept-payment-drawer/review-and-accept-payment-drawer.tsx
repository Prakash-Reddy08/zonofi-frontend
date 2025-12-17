import React from 'react';
import './review-and-accept-payment-drawer.scss';
import { Avatar } from '@zonofi/chats-web';
import { SVGS } from '@zonofi/commerce-design-system';
import { colors, Tooltip } from '@zonofi/shared';
import {
  PaymentDetails,
  PaymentProof,
  SelectInvoice,
  PaymentButtons,
  PaymentProofToggle,
  PaymentProofUpload,
} from './components';
import { useReviewAndAcceptPaymentDrawer } from './use-review-and-accept-payment-drawer';
import {
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedCustomerDetails,
  InvoiceStatusEnum,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import { DualDrawer, Toast } from '@zonofi/seller-design-system';
import DrawerWrapper from '../drawer-wrapper/drawer-wrapper';
import { Drawer } from '@mui/material';
import { ZoAvatar } from '@zonofi/zo-components';

interface ReviewAcceptPaymentDrawerProps {
  isOpen?: boolean;
  paymentId?: string;
  selectedCustomerName?: string;
  onClose?: () => void;
}

export const ReviewAcceptPaymentDrawer: React.FC<
  ReviewAcceptPaymentDrawerProps
> = ({ isOpen, paymentId, selectedCustomerName, onClose }) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const { open } = useAppSelector(getChatActionDrawer);

  const senderName =
    selectedCustomer?.name ||
    currentChannel?.customerName ||
    currentChannel?.channelName ||
    '';

  const {
    formData,
    isLoading,
    isPaymentProofOpen,
    onPaymentProofClick,
    onUpdateValue,
    selectedInvoices,
    setSelectedInvoices,
    onConfirmPayment,
    onRejectPayment,
    onCloseDrawer,
    viewMode,
    isConfirming,
    getPaymentDetailsAPIResponse,
    fieldPaymentModeMapping,
    onUpload,
    uploadError,
    isImageParsing,
    isCreate,
    uploadedFileDetails,
    parseFile,
    selectedUploadedFileDetails,
    setSelectedUploadedFileDetails,
    onPaymentProofClose,
    deleteFile,
    onUploadPayment,
    parsedFile,
    files,
    toastMsg,
    setToastMsg,
    generateDocNumber,
  } = useReviewAndAcceptPaymentDrawer({ onClose, paymentId, isOpen });
  console.log('formData: ', formData);

  return (
    <Drawer
      open={open || isOpen || false}
      onClose={onCloseDrawer || onClose}
      sx={{
        width: 'max-content',
      }}
      anchor="right"
    >
      <div className="review-and-accept-payment-drawer">
        <div className="review-and-accept-payment-drawer-header primary-font-semibold">
          <div className="header-left">
            <div className="title">
              <span
                className="primary-font-regular"
                style={{ color: '#808285', fontSize: '12px' }}
              >
                {isCreate
                  ? 'Upload Payment Receipt to '
                  : 'Review and Accept Payment from '}
              </span>
              <div className="sub-head">
                {/* <Avatar
                id=""
                size="mini"
                title={
                  senderName ||
                  currentChannel?.description ||
                  selectedCustomerName ||
                  ''
                }
              /> */}
                <ZoAvatar
                  title={
                    senderName ||
                    currentChannel?.description ||
                    selectedCustomerName ||
                    ''
                  }
                />
                <span>
                  {senderName ||
                    currentChannel?.description ||
                    selectedCustomerName ||
                    ''}
                </span>
              </div>
            </div>
          </div>
          <Tooltip title="Close">
            <div className="close" onClick={onCloseDrawer}>
              <SVGS.CloseIconBlack
                // color={colors.gray.primary}
                onClick={onCloseDrawer}
                style={{ cursor: 'pointer' }}
              />
            </div>
          </Tooltip>
        </div>
        <div className="review-and-accept-payment-drawer-container">
          {isPaymentProofOpen && (
            <PaymentProof
              formData={formData}
              parseFile={parseFile}
              uploadError={uploadError}
              selectedUploadedFileDetails={selectedUploadedFileDetails}
              onPaymentProofClose={onPaymentProofClose}
              type={formData?.status as InvoiceStatusEnum}
            />
          )}
          <div className="review-and-accept-payment-drawer-body">
            {isLoading ? (
              <div className="review-and-accept-payment-drawer-body-loader">
                <TailSpin height={40} width={40} />
              </div>
            ) : getPaymentDetailsAPIResponse?.isError ? (
              <span className="seller-font-size-regular primary-font-regular">
                Something went wrong!
              </span>
            ) : (
              <div className="review-and-accept-payment-drawer-body-section">
                <div className="review-and-accept-payment-drawer-body-section-container">
                  {(formData?.status !== InvoiceStatusEnum.PAYMENT_PENDING ||
                    files?.length > 0) && (
                    <PaymentProofUpload
                      onUploadClick={onUpload}
                      uploadedFileDetails={uploadedFileDetails}
                      parseFile={parseFile}
                      setSelectedUploadedFileDetails={
                        setSelectedUploadedFileDetails
                      }
                      selectedUploadedFileDetails={selectedUploadedFileDetails}
                      onPaymentProofClick={onPaymentProofClick}
                      deleteFile={deleteFile}
                      parsedFile={parsedFile}
                      files={files}
                      type={formData?.status as InvoiceStatusEnum}
                    />
                  )}
                  <PaymentDetails
                    formData={formData}
                    onUpdateValue={onUpdateValue}
                    viewMode={viewMode}
                    fieldPaymentModeMapping={fieldPaymentModeMapping}
                    isImageParsing={isImageParsing}
                    generateDocNumber={generateDocNumber}
                  />
                  <SelectInvoice
                    formData={formData}
                    onUpdateValue={onUpdateValue}
                    selectedInvoices={selectedInvoices}
                    setSelectedInvoices={setSelectedInvoices}
                    viewMode={viewMode}
                  />
                </div>
                {!viewMode && (
                  <PaymentButtons
                    onConfirmPayment={onConfirmPayment}
                    onRejectPayment={onRejectPayment}
                    isConfirming={isConfirming}
                    isCreate={isCreate}
                    onUploadPayment={onUploadPayment}
                    isDisable={
                      formData?.status === InvoiceStatusEnum.PAYMENT_PENDING
                    }
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </Drawer>
  );
};
