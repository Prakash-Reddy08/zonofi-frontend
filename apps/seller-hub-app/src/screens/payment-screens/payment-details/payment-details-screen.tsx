import React, { useEffect, useMemo, useState } from 'react';
import './payment-details-screen.scss';
import {
  PaymentDetailsState,
  SVGS,
  usePaymentDetails,
  View,
  Text,
  StatusBadge,
  getPaymentStatusText,
  getPaymentStatusStyle,
  TouchableOpacity,
  CommonButton,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getPaymentCustomerInfo,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetPaymentDetailsByIdQuery,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { paymentId } = useParams();
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [mappedPaymentDetails, setMappedPaymentDetails] =
    useState<PaymentDetailsState>({
      paymentDetails: [],
      paymentMedia: [],
      paymentInvoice: [],
    });
  const [paymentCustInfo, setPaymentCustInfo] = useState({
    paymentRefCode: '',
    customerName: '',
    status: '',
  });

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const { paymentDetailsDataMapping } = usePaymentDetails();
  const [getPaymentDetailsById, paymentDetailsByIdResponse] =
    useLazyGetPaymentDetailsByIdQuery();

  useEffect(() => {
    if (paymentCustomerInfo) {
      setPaymentCustInfo(paymentCustomerInfo);
    }
  }, [paymentCustomerInfo]);

  useEffect(() => {
    if (paymentId) {
      getPaymentDetailsById({
        paymentId,
        includeSettlement: true,
        workspaceId: sellerWorkspaceId,
        sellerWorkspaceId,
      });
    }
  }, [paymentId]);

  useEffect(() => {
    if (
      paymentDetailsByIdResponse.isSuccess &&
      paymentDetailsByIdResponse.data
    ) {
      const { mappedPaymentDetails } = paymentDetailsDataMapping({
        paymentData: paymentDetailsByIdResponse.data,
      });

      setMappedPaymentDetails(mappedPaymentDetails);
    }
  }, [paymentDetailsByIdResponse]);

  const isPermittedToAcceptReject = useMemo(() => {
    return paymentDetailsByIdResponse.data?.status === 'SNT';
  }, [paymentDetailsByIdResponse.data?.status]);

  console.log('mappedPaymentDetails::', mappedPaymentDetails.paymentDetails);
  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payment Details',
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.BackArrow,
      }}
    >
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
              {mappedPaymentDetails.paymentMedia?.map((media, index) => (
                <View key={media.id} className="media-main-view">
                  <View className="media-main-view--left">
                    <img src={SVGS.CheckGreen} />
                    <Text className="media-main-view--text font-regular">
                      {media.name}
                    </Text>
                  </View>
                  <TouchableOpacity className="media-main-view--dot">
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

        {!isEmpty(mappedPaymentDetails.paymentInvoice) && (
          <View>
            <View>
              <Text className="payment-detail-header font-semibold">
                {'SELECT INVOICES'}
              </Text>
              <Text className="payment-detail-sub-header font-regular">
                {'Linked payment to outstanding invoices'}
              </Text>
            </View>
          </View>
        )}
      </View>
      <View className="payment-details-buttons-view">
        <CommonButton
          text="Reject"
          buttonStyle="reject-button-view"
          onPress={() => {}}
          endIcon={SVGS.CloseWhite}
          spinnerColor={'white'}
          spinnerStyle="reject-button-view-spinner"
          loading={false}
          spinnerSize={20}
        />
        {!isPermittedToAcceptReject && (
          <CommonButton
            text="Accept"
            buttonStyle="accept-button-view"
            onPress={() => {}}
            endIcon={SVGS.ArrowRightWhite}
            spinnerStyle="accept-button-view-spinner"
            spinnerColor={'white'}
            spinnerSize={20}
            loading={false}
          />
        )}
      </View>
    </ScreenWrapper>
  );
};
