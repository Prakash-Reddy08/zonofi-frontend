import { useEffect, useMemo, useState } from 'react';
import {
  BottomModal,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  PaymentDetailsScreenContent,
  PaymentStatusEnum,
  SendInvoiceSuccessDrawer,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import {
  PaymentDetailsByiIdResponse,
  PaymentDetailsState,
  PaymentInvoiceMap,
  PublishMessagePayload,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getPaymentCustomerInfo,
  getWorkspaceId,
  updateEditPaymentDetails,
  updatePaymentCustomerInfo,
  updateSendType,
  useAppSelector,
  usePublishMessageMutation,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import Popup from 'reactjs-popup';
import { SVGS } from '../../assets';
import './daybook-payment-details.scss';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { MessageType } from '@zonofi/common';

const formatInvoices = (eachInvoice: PaymentInvoiceMap[]) => {
  if (!Array.isArray(eachInvoice) || eachInvoice.length === 0) return '';
  if (typeof eachInvoice?.[0] === 'string') {
    return eachInvoice.join(', ');
  } else if (typeof eachInvoice?.[0] === 'object') {
    return eachInvoice
      .map((eachObject) => eachObject?.docNumber)
      .filter(Boolean)
      .join(', ');
  }
  return '';
};

export const DaybookScreenPaymentDetails: React.FC = () => {
  const navigate = useNavigate();
  const { paymentId } = useParams();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [paymentInfo, setPaymentInfo] = useState<PaymentDetailsState>();
  const [response, setResponse] = useState<PaymentDetailsByiIdResponse>();
  const [showSendSuccessModal, setShowSendSuccessModal] =
    useState<boolean>(false);

  const [publishMessage, sendpublishMessageRes] = usePublishMessageMutation();

  const paymentCustInfo = useMemo(() => {
    return {
      paymentRefCode: String(paymentCustomerInfo?.paymentRefCode),
      customerName: String(paymentCustomerInfo?.customerName),
      status: String(paymentCustomerInfo?.status),
    };
  }, [paymentCustomerInfo]);

  const onSendPayment = () => {
    const messageId = uuidv4() as string;
    const data = [
      {
        amount: response?.amountPaid,
        invoiceRefCode: formatInvoices(response?.paymentInvoiceMap),
        paymentDate: response?.paymentDate,
        paymentId: response?.id,
        paymentRefCode: response?.paymentRefCode,
        paymentType: response?.paymentMode,
      },
    ];

    const payload: PublishMessagePayload = {
      sellerWorkspaceId,
      inviteIds: [response.inviteId],
      message: {
        type: MessageType.PAYMENT_RECEIPT,
        _id: messageId,
        cAt: moment().valueOf().toString(),
        chnType: 'C',
        _v: 2,
        source: 'system',
        data: data,
      },
    };

    publishMessage(payload);
  };

  useEffect(() => {
    if (sendpublishMessageRes?.isSuccess) {
      setShowSendSuccessModal(true);
    }
  }, [sendpublishMessageRes]);

  const toolTipAction = useMemo(
    () => [
      {
        key: 'editPayment',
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
      {
        key: 'sendPayment',
        icon: SVGS.SendPayment,
        text: 'Send Payment',
        onPress: onSendPayment,
      },
    ],
    [paymentInfo, response, paymentCustInfo]
  );

  const isPermittedToAcceptReject = useMemo(() => {
    return response && response?.status === PaymentStatusEnum.SENT;
  }, [response]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payment Details',
        ...(isPermittedToAcceptReject && {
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
        }),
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
            successDescription={'Payment has been sent successfully'}
          />
        }
        isVisible={showSendSuccessModal}
        onLeftAction={() => {
          dispatch(updateSendType(''));
          setShowSendSuccessModal(false);
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          navigate(FIELD_OPS_ROUTES.PAYMENT);
        }}
        showHeader={false}
        showDivider={false}
      />
    </ScreenWrapper>
  );
};
