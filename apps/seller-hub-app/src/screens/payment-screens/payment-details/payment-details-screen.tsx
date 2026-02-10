import React, { useMemo, useState } from 'react';
import './payment-details-screen.scss';
import {
  SVGS,
  View,
  SELLER_WEBAPP_ROUTES,
  Text,
  TouchableOpacity,
  PaymentDetailsScreenContent,
  PaymentStatusEnum,
  useSendPayment,
  BottomModal,
  SendInvoiceSuccessDrawer,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import { useNavigate, useParams } from 'react-router-dom';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import {
  PaymentDetailsByiIdResponse,
  PaymentDetailsState,
  dispatch,
  getPaymentCustomerInfo,
  updateEditPaymentDetails,
  updatePaymentCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import Popup from 'reactjs-popup';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { paymentId } = useParams();

  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [paymentInfo, setPaymentInfo] = useState<PaymentDetailsState>();
  const [response, setResponse] = useState<PaymentDetailsByiIdResponse>();

  const payments = useMemo(
    () =>
      response
        ? [
            {
              id: response.id,
              inviteId: response.inviteId,
              amountPaid: response.amountPaid,
              paymentDate: response.paymentDate,
              paymentRefCode: response.paymentRefCode,
              paymentMode: response.paymentMode,
              invoices: response.paymentInvoiceMap,
            },
          ]
        : [],
    [response]
  );

  const paymentCustInfo = useMemo(() => {
    return {
      paymentRefCode: String(paymentCustomerInfo?.paymentRefCode),
      customerName: String(paymentCustomerInfo?.customerName),
      status: String(paymentCustomerInfo?.status),
    };
  }, [paymentCustomerInfo]);

  const { sendPayment, showSuccessModal, onSuccessClose } = useSendPayment(
    payments,
    () => navigate(SELLER_WEBAPP_ROUTES.ACCEPT_PAYMENTS)
  );

  const isPermittedToAcceptReject = useMemo(() => {
    return response && response?.status === PaymentStatusEnum.SENT;
  }, [response]);

  const toolTipAction = useMemo(() => {
    if (isPermittedToAcceptReject) {
      return [
        {
          icon: SVGS.PencilIcon,
          text: 'Edit',
          onPress: () => {
            dispatch(updateEditPaymentDetails(paymentInfo!));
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
    }
    return [
      // {
      //   key: 'sendPayment',
      //   icon: SVGS.SendPayment,
      //   text: 'Send Payment',
      //   onPress: sendPayment,
      // },
    ];
  }, [
    isPermittedToAcceptReject,
    paymentInfo,
    paymentCustInfo,
    response,
    paymentId,
  ]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payment Details',
        rightIcons: [
          ...(toolTipAction.length > 0
            ? [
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
                            <Text className="tool-tip-view--text font-semibold">
                              {item.text}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </Popup>
                  ),
                },
              ]
            : []),
        ],
      }}
    >
      <PaymentDetailsScreenContent
        setPaymentInfo={setPaymentInfo}
        setResponse={setResponse}
      />
      <BottomModal
        children={
          <SendInvoiceSuccessDrawer
            successHeading={'Payment Sent Successfully!'}
            successDescription={'Payment has been sent successfully'}
          />
        }
        isVisible={showSuccessModal}
        onLeftAction={onSuccessClose}
        showHeader={false}
        showDivider={false}
      />
    </ScreenWrapper>
  );
};
