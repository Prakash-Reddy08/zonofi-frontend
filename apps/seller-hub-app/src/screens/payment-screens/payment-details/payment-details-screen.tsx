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
  SELLER_WEBAPP_ROUTES,
  PaymentInvoiceCard,
  Text,
  TouchableOpacity,
  PaymentDetailsModalGroup,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import {
  dispatch,
  updateEditPaymentDetails,
  updatePaymentCustomerInfo,
} from '@zonofi/zono-money-store';
import Popup from 'reactjs-popup';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';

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
    paymentId,
    response,
  } = usePaymentDetails();

  const toolTipAction = [
    {
      icon: SVGS.PencilIcon,
      text: 'Edit',
      onPress: () => {
        dispatch(updateEditPaymentDetails(mappedPaymentDetails));
        dispatch(
          updatePaymentCustomerInfo({
            paymentRefCode: paymentCustInfo?.paymentRefCode,
            customerName: paymentCustInfo?.customerName,
            status: paymentCustInfo?.status,
            createdBy: response?.createdBy,
            inviteId: response?.inviteId,
          })
        );
        navigate(`${SELLER_WEBAPP_ROUTES.EDIT_PAYMENT}/${paymentId}`);
      },
    },
  ];

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Payment Details',
          ...(isPermittedToAcceptReject && {
            rightIcons: [
              {
                icon: (
                  <Popup
                    trigger={
                      <div className="popup-trigger">
                        <ThreeDot color="#ffffff" />
                      </div>
                    }
                    position="bottom right"
                    closeOnDocumentClick
                    nested
                    arrow={false}
                  >
                    <View className="tool-tip-view">
                      {toolTipAction.map((item, index) => (
                        <TouchableOpacity
                          key={index}
                          className="tool-tip-view--content"
                          onPress={item.onPress}
                        >
                          <img src={item.icon} alt="" />
                          <Text className="tool-tip-view--text font-semiBold">
                            {item.text}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </Popup>
                ),
              },
            ],
          }),
        }}
      >
        <View className="payment-details-scrollable">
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

              {!isEmpty(mappedPaymentDetails.paymentInvoice) && (
                <PaymentInvoiceCard
                  paymentInvoice={mappedPaymentDetails.paymentInvoice}
                />
              )}
            </View>
          )}
        </View>

        <PaymentDetailsModalGroup
          successState={successState}
          threeDotState={showThreeDotModal}
          selectedMedia={selectedMedia as FileUploadOutput}
          modalState={modalState}
          onWhatsAppPress={onWhatsAppPress}
          onCloseMediaModal={() => setShowThreeDotModal(false)}
          onCloseSuccessModal={() => setSuccessState(false)}
          onViewImagePress={() =>
            setModalState({ showOption: false, showImage: true })
          }
        />
      </ScreenWrapper>
      {!isLoading && isPermittedToAcceptReject && (
        <View className="payment-details-buttons-view">
          <CommonButton
            text="Reject"
            buttonStyle="reject-button-view"
            onPress={onRejectPress}
            endIcon={SVGS.CloseWhite}
            spinnerColor="white"
            spinnerStyle="reject-button-view-spinner"
            loading={false}
            spinnerSize={20}
          />
          <CommonButton
            text="Accept"
            buttonStyle="accept-button-view"
            onPress={onAcceptPress}
            endIcon={<ArrowRight color="#ffffff" />}
            spinnerStyle="accept-button-view-spinner"
            spinnerColor="white"
            spinnerSize={20}
            loading={acceptLoader}
          />
        </View>
      )}
    </>
  );
};
