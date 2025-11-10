import React, { useCallback, useMemo, useState } from 'react';
import './payment-details-screen.scss';
import {
  SVGS,
  View,
  SELLER_WEBAPP_ROUTES,
  Text,
  TouchableOpacity,
  PaymentDetailsScreenContent,
  PaymentStatusEnum,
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

  const paymentCustInfo = useMemo(() => {
    return {
      paymentRefCode: String(paymentCustomerInfo?.paymentRefCode),
      customerName: String(paymentCustomerInfo?.customerName),
      status: String(paymentCustomerInfo?.status),
    };
  }, [paymentCustomerInfo]);

  const onTooltipAction = useCallback(() => {
    paymentInfo && dispatch(updateEditPaymentDetails(paymentInfo));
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
  }, [
    navigate,
    paymentCustInfo?.customerName,
    paymentCustInfo?.paymentRefCode,
    paymentCustInfo?.status,
    paymentId,
    paymentInfo,
    response?.createdBy,
    response?.inviteId,
  ]);

  const toolTipAction = [
    {
      icon: SVGS.PencilIcon,
      text: 'Edit',
      onPress: onTooltipAction,
    },
  ];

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
      disableScroll={true}
    >
      <PaymentDetailsScreenContent
        setPaymentInfo={setPaymentInfo}
        setResponse={setResponse}
      />
    </ScreenWrapper>
  );
};
