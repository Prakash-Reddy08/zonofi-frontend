import React, { useMemo } from 'react';
import './invoice-details-screen.scss';
import { ScreenWrapper } from '../../../layout';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate } from 'react-router-dom';
import {
  InvoiceCard,
  InvoiceDetails,
  ListSkeleton,
  SELLER_WEBAPP_ROUTES,
  SVGS,
  Text,
  TouchableOpacity,
  useInvoiceDetails,
  useUrlDateRange,
  View,
} from '@zonofi/seller-hub';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import Popup from 'reactjs-popup';
import { dispatch, updateSendInvoiceType } from '@zonofi/zono-money-store';

export const InvoiceDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const { invoiceDetails, invoiceDetailsRes, handleInvoiceDownload } =
    useInvoiceDetails();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const onInvoicePress = () => {
    dispatch(updateSendInvoiceType('sendInvoices'));
    updateRange(appliedDateRange);
    navigate(SELLER_WEBAPP_ROUTES.SEND_INVOICES);
  };

  const onPaymentRequest = () => {
    dispatch(updateSendInvoiceType('paymentRequest'));
    updateRange(appliedDateRange);
    navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
  };

  const toolTipAction = useMemo(
    () => [
      {
        key: 'paymentRequest',
        icon: SVGS.SendPayment,
        text: 'Send Payment Request',
        onPress: onPaymentRequest,
      },
      {
        key: 'sendInvoices',
        icon: SVGS.SendInvoice,
        text: 'Send Invoices',
        onPress: onInvoicePress,
      },
    ],
    [onPaymentRequest, onInvoicePress]
  );

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoice Details',
        onLeftPress: () => navigate(-1),
        rightIcons: [
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: handleInvoiceDownload,
          },
          {
            icon: (
              <Popup
                trigger={
                  <div className="tool-tip-trigger">
                    <ThreeDot color="#ffffff" />
                  </div>
                }
                position="bottom right"
                closeOnDocumentClick
                nested
                arrow={false}
              >
                <View className="tool-tip-container">
                  {toolTipAction.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      className="tool-tip-container--content"
                      onPress={item.onPress}
                    >
                      <img src={item.icon} />
                      <Text className="tool-tip-container--text font-regular">
                        {item.text}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </Popup>
            ),
          },
        ],
      }}
    >
      {invoiceDetailsRes?.isLoading ? (
        <ListSkeleton />
      ) : (
        <View className="invoice-details-screen">
          {invoiceDetailsRes?.isSuccess && (
            <InvoiceCard invoiceItem={invoiceDetailsRes?.data} />
          )}
          {invoiceDetails && <InvoiceDetails invoiceDetails={invoiceDetails} />}
        </View>
      )}
    </ScreenWrapper>
  );
};
