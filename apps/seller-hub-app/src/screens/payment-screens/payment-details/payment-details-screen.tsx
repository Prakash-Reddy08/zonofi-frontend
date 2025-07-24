import React from 'react';
import './payment-details-screen.scss';
import {
  SVGS,
  View,
  CommonButton,
  usePaymentDetails,
  PaymentDetailsSkeleton,
  PaymentCustomerInfo,
  PaymentMediaCard,
  PaymentDetailsCard,
  PaymentModalGroup,
  SELLER_WEBAPP_ROUTES,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import {
  dispatch,
  MediaItem,
  updateEditPaymentDetails,
} from '@zonofi/zono-money-store';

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
        ...(isPermittedToAcceptReject && {
          rightIcons: [
            {
              icon: <ThreeDot color="#ffffff" />,
              onPress: () => {
                dispatch(updateEditPaymentDetails(mappedPaymentDetails));
                navigate(SELLER_WEBAPP_ROUTES.EDIT_PAYMENTS);
              },
            },
          ],
        }),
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
      <PaymentModalGroup
        successState={successState}
        threeDotState={showThreeDotModal}
        selectedMedia={selectedMedia as MediaItem}
        modalState={modalState}
        onWhatsAppPress={onWhatsAppPress}
        onCloseMediaModal={() => setShowThreeDotModal(false)}
        onCloseSuccessModal={() => setSuccessState(false)}
        onViewImagePress={() =>
          setModalState({ showOption: false, showImage: true })
        }
      />
    </ScreenWrapper>
  );
};
