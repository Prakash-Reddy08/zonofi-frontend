import React from 'react';
import './payment-details-screen.scss';
import {
  SVGS,
  View,
  Text,
  TouchableOpacity,
  CommonButton,
  usePaymentDetails,
  SuccessModal,
  CommonModal,
  PaymentDetailsSkeleton,
  PaymentCustomerInfo,
  PaymentMediaCard,
  PaymentDetailsCard,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const {
    paymentCustInfo,
    mappedPaymentDetails,
    isPermittedToAcceptReject,
    onAcceptPress,
    onRejectPress,
    acceptLoader,
    successState,
    setSuccessState,
    onWhatsAppPress,
    onThreeDotPress,
    showThreeDotModal,
    setShowThreeDotModal,
    selectedMedia,
    modalState,
    setModalState,
    isLoading,
  } = usePaymentDetails();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payment Details',
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.BackArrow,
        rightIcons: [{ icon: <ThreeDot color="#ffffff" />, onPress: () => {} }],
      }}
    >
      {isLoading ? (
        <PaymentDetailsSkeleton />
      ) : (
        <View className="payment-details-container">
          {!isEmpty(paymentCustInfo) && (
            <PaymentCustomerInfo paymentCustInfo={paymentCustInfo} />
          )}

          {!isEmpty(mappedPaymentDetails.paymentMedia) && (
            <PaymentMediaCard
              mediaFile={mappedPaymentDetails.paymentMedia}
              onThreeDotPress={onThreeDotPress}
            />
          )}

          {!isEmpty(mappedPaymentDetails.paymentDetails) && (
            <PaymentDetailsCard
              paymentDetails={mappedPaymentDetails.paymentDetails}
            />
          )}

          {/* {!isEmpty(mappedPaymentDetails.paymentInvoice) && (
          <View>
            <View>
              <Text className="payment-detail-header font-semibold">
                {'SELECT INVOICES'}
              </Text>
              <Text className="payment-detail-sub-header font-regular">
                {'Linked payment to outstanding invoices'}
              </Text>
            </View>

            <View className="payment-details-invoice-container">
              {mappedPaymentDetails.paymentInvoice?.map((item) => (
                <View></View>
              ))}
            </View>
          </View>
        )} */}
        </View>
      )}
      {!isLoading && isPermittedToAcceptReject && (
        <View className="payment-details-buttons-view">
          <CommonButton
            text="Reject"
            buttonStyle="reject-button-view"
            onPress={onRejectPress}
            endIcon={SVGS.CloseWhite}
            spinnerColor={'white'}
            spinnerStyle="reject-button-view-spinner"
            loading={false}
            spinnerSize={20}
          />
          <CommonButton
            text="Accept"
            buttonStyle="accept-button-view"
            onPress={onAcceptPress}
            endIcon={SVGS.ArrowRightWhite}
            spinnerStyle="accept-button-view-spinner"
            spinnerColor={'white'}
            spinnerSize={20}
            loading={acceptLoader}
          />
        </View>
      )}
      <SuccessModal
        open={successState}
        onClose={() => setSuccessState(false)}
        message={'Payment Accepted!'}
        description={'You have successfully accepted the payment.'}
        showShareButton={false}
        onMainTextPress={onWhatsAppPress}
        mainText="Go to WhatsApp"
      />
      <CommonModal
        isVisible={showThreeDotModal}
        title="Media File"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={() => setShowThreeDotModal(false)}
        onRightAction={() => setShowThreeDotModal(false)}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        children={
          <View
            className={`modal-image-container ${
              modalState.showImage && 'image-centre'
            }`}
          >
            {modalState?.showOption ? (
              <TouchableOpacity
                onPress={() =>
                  setModalState({ showOption: false, showImage: true })
                }
                className="modal-view-image"
              >
                <img src={SVGS.ViewImage} />
                <Text className="modal-view-image--text font-semibold">
                  {'View Image'}
                </Text>
              </TouchableOpacity>
            ) : (
              <img src={selectedMedia?.path} className="modal-image" />
            )}
          </View>
        }
        showDivider
      />
    </ScreenWrapper>
  );
};
