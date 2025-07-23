import React from 'react';
import './payment-details-screen.scss';
import {
  SVGS,
  View,
  Text,
  StatusBadge,
  getPaymentStatusText,
  getPaymentStatusStyle,
  TouchableOpacity,
  CommonButton,
  usePaymentDetails,
  SuccessModal,
  CommonModal,
  PaymentDetailsSkeleton,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';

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
      }}
    >
      {isLoading ? (
        <PaymentDetailsSkeleton />
      ) : (
        <View className="payment-details-container">
          {!isEmpty(paymentCustInfo) && (
            <View className="payment-card-view">
              <View className="payment-card-view--left">
                <img src={SVGS.ProductCardIcon} />
                <View className="payment-card-text">
                  <Text className="payment-card-text--ref font-semibold">
                    {paymentCustInfo?.paymentRefCode ?? 'N/A'}
                  </Text>
                  {paymentCustInfo?.customerName && (
                    <Text className="payment-card-text--customer font-semibold">{`By ${
                      paymentCustInfo?.customerName ?? 'N/A'
                    }`}</Text>
                  )}
                </View>
              </View>
              <StatusBadge
                status={getPaymentStatusText(paymentCustInfo?.status ?? '')}
                style={getPaymentStatusStyle(paymentCustInfo?.status ?? '')}
              />
            </View>
          )}

          {!isEmpty(mappedPaymentDetails.paymentMedia) && (
            <View>
              <View>
                <Text className="payment-detail-header font-semibold">
                  {'UPLOAD PAYMENT RECEIPT'}
                </Text>
                <Text className="payment-detail-sub-header font-regular">
                  {
                    'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'
                  }
                </Text>
              </View>

              <View className="payment-details-media-container">
                {mappedPaymentDetails.paymentMedia?.map((media) => (
                  <View key={media.id} className="media-main-view">
                    <View className="media-main-view--left">
                      <img src={SVGS.CheckGreen} />
                      <Text className="media-main-view--text font-regular">
                        {media.name}
                      </Text>
                    </View>
                    <TouchableOpacity
                      className="media-main-view--dot"
                      onPress={() => onThreeDotPress?.(media)}
                    >
                      <img src={SVGS.ThreeDot} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}

          {!isEmpty(mappedPaymentDetails.paymentDetails) && (
            <View>
              <View>
                <Text className="payment-detail-header font-semibold">
                  {'PARSED PAYMENT DETAILS'}
                </Text>
                <Text className="payment-detail-sub-header font-regular">
                  {
                    'The information below is pre-populated from the uploaded image'
                  }
                </Text>
              </View>

              <View className="payment-details-info-container">
                {mappedPaymentDetails.paymentDetails?.map((item) => (
                  <View key={item.key}>
                    <Text className="payment-details-info-container--label font-semibold">
                      {item?.label}
                    </Text>
                    <Text className="payment-details-info-container--value font-semibold">
                      {item?.value}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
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
      {showThreeDotModal && (
        <CommonModal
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
      )}
    </ScreenWrapper>
  );
};
