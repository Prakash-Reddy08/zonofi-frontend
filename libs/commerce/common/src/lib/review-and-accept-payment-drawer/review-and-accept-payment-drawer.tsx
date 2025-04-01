import React from 'react';
import './review-and-accept-payment-drawer.scss';
import { Avatar } from '@zonofi/chats-web';
import { SVGS } from '@zonofi/commerce-design-system';
import { colors } from '@zonofi/shared';
import {
  PaymentDetails,
  PaymentProof,
  SelectInvoice,
  PaymentButtons,
  PaymentProofToggle,
} from './components';
import { useReviewAndAcceptPaymentDrawer } from './use-review-and-accept-payment-drawer';
import {
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import { DualDrawer } from '@zonofi/seller-design-system';

interface ReviewAcceptPaymentDrawerProps {
  isOpen?: boolean;
  paymentId?: string;
  onClose?: () => void;
}

export const ReviewAcceptPaymentDrawer: React.FC<
  ReviewAcceptPaymentDrawerProps
> = ({ isOpen, paymentId, onClose }) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const { open } = useAppSelector(getChatActionDrawer);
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
    parseImage,
  } = useReviewAndAcceptPaymentDrawer({ onClose, paymentId, isOpen });
  console.log('formData: ', formData);

  return (
    <DualDrawer
      isOpen={open || isOpen || false}
      onClose={onCloseDrawer || onClose}
      width="80%"
      primaryDrawerWidth="50%"
      primaryDrawerComponent={
        <div className="review-and-accept-payment-drawer">
          <div className="review-and-accept-payment-drawer-header primary-font-semibold">
            <div className="header-left">
              {paymentId ? (
                <span>Review and Accept Payment</span>
              ) : (
                <>
                  <span>Review and Accept Payment from</span>
                  <Avatar
                    id=""
                    size="mini"
                    title={
                      currentChannel?.channelName ||
                      currentChannel?.description ||
                      ''
                    }
                  />
                  <span>
                    {currentChannel?.channelName ||
                      currentChannel?.description ||
                      ''}
                  </span>
                </>
              )}
            </div>

            <SVGS.CloseIconBlack
              color={colors.gray.primary}
              onClick={onCloseDrawer}
              style={{ cursor: 'pointer' }}
            />
          </div>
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
                <PaymentDetails
                  formData={formData}
                  onUpdateValue={onUpdateValue}
                  viewMode={viewMode}
                  fieldPaymentModeMapping={fieldPaymentModeMapping}
                  isImageParsing={isImageParsing}
                  parseImage={parseImage}
                />
                <SelectInvoice
                  formData={formData}
                  onUpdateValue={onUpdateValue}
                  selectedInvoices={selectedInvoices}
                  setSelectedInvoices={setSelectedInvoices}
                  viewMode={viewMode}
                />
                {!viewMode && (
                  <PaymentButtons
                    onConfirmPayment={onConfirmPayment}
                    onRejectPayment={onRejectPayment}
                    isConfirming={isConfirming}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      }
      secondaryDrawerComponent={
        <PaymentProof
          formData={formData}
          onUpload={onUpload}
          uploadError={uploadError}
        />
      }
      secondaryDrawerToggle={
        <PaymentProofToggle
          isOpen={isPaymentProofOpen}
          onClick={onPaymentProofClick}
        />
      }
      haveSecondaryDrawer={true}
      isSecondaryDrawerOpen={isPaymentProofOpen}
    />
  );
};
