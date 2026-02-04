import React, { useMemo, useState } from 'react';
import {
  BottomModal,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  PaymentDetailsScreenContent,
  PaymentStatusEnum,
  SendInvoiceSuccessDrawer,
  TouchableOpacity,
  useSendPayment,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import {
  PaymentDetailsByiIdResponse,
  PaymentDetailsState,
  dispatch,
  getPaymentCustomerInfo,
  updateEditPaymentDetails,
  updatePaymentCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import Popup from 'reactjs-popup';
import { SVGS } from '../../../assets';
import './daybook-payment-details.scss';

export const DaybookScreenPaymentDetails: React.FC = () => {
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

  const { sendPayment, showSuccessModal, onSuccessClose } = useSendPayment(
    payments,
    () => navigate(FIELD_OPS_ROUTES.PAYMENT)
  );

  const paymentCustInfo = useMemo(() => {
    return {
      paymentRefCode: String(paymentCustomerInfo?.paymentRefCode),
      customerName: String(paymentCustomerInfo?.customerName),
      status: String(paymentCustomerInfo?.status),
    };
  }, [paymentCustomerInfo]);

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
            navigate(`${FIELD_OPS_ROUTES.EDIT_PAYMENT}/${paymentId}`);
          },
        },
      ];
    }
    return [
      {
        key: 'sendPayment',
        icon: SVGS.SendPayment,
        text: 'Send Payment',
        onPress: sendPayment,
      },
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
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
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
                <div className="tool-tip-view">
                  {toolTipAction.map((item) => (
                    <TouchableOpacity
                      key={item.key}
                      className="tool-tip-view--content"
                      onPress={item.onPress}
                    >
                      <img src={item.icon} alt="" />
                      <span className="tool-tip-view--text font-semiBold">
                        {item.text}
                      </span>
                    </TouchableOpacity>
                  ))}
                </div>
              </Popup>
            ),
          },
        ],
      }}
      disableScroll={true}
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
