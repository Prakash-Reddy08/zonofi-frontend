import React from 'react';
import './payment-advice.scss';
import { usePaymentAdvice } from './hooks/use-payment-advice';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { startCase } from 'lodash';
export const PaymentAdvice = () => {
  const {
    lineOrderId,
    totalAmountWithTax,
    totalItems,
    sellerName,
    isLoading,
    onBackBtnClick,
    onCopy,
    copiedLabel,
    bankAccountDetails,
    upiDetails,
  } = usePaymentAdvice();
  if (isLoading) {
    return (
      <div className="payment-advice-loading">
        <LoadingSpinner />
      </div>
    );
  }
  return (
    <div className="payment-advice-screen">
      <div className="payment-advice-screen-navbar font-primary-semibold">
        <img src={SVGS.LeftArrowBlack} alt="" onClick={onBackBtnClick} />
        Payment Advice
      </div>
      <div className="payment-advice-screen-body">
        <div className="payment-advice-screen-body-order-details">
          <div className="payment-advice-screen-body-order-details-top">
            <div className="payment-advice-screen-body-order-details-top-amount font-primary-bold">
              {totalAmountWithTax}
            </div>
            <div className="payment-advice-screen-body-order-details-top-label font-primary">
              Total Amount to Pay
            </div>
          </div>
          <div className="payment-advice-screen-body-order-details-bottom">
            <div className="payment-advice-screen-body-order-details-bottom-title font-primary-semibold">
              {sellerName || "Seller's Name"}
            </div>
            <div className="payment-advice-screen-body-order-details-bottom-sub-title font-primary">
              Order #{lineOrderId} • Items: {totalItems}
            </div>
          </div>
        </div>
        {upiDetails?.qrUrl && upiDetails?.id && (
          <div className="payment-advice-screen-body-upi-details">
            <div className="payment-advice-screen-body-upi-details-title font-primary-semibold">
              <img src={SVGS.UpiIcon} alt="" width={20} /> UPI
            </div>
            <div className="payment-advice-screen-body-upi-details-content">
              <div className="payment-advice-screen-body-upi-details-content-label font-primary-regular">
                Scan QR Code to Pay
              </div>
              <div className="payment-advice-screen-body-upi-details-content-qr-image">
                <img src={upiDetails?.qrUrl} alt="" width={216} height={213} />
              </div>
              <div className="payment-advice-screen-body-upi-details-content-bottom">
                <div className="payment-advice-screen-body-upi-details-content-bottom-left">
                  <div className="payment-advice-screen-body-upi-details-content-bottom-left-name font-primary-semibold">
                    {upiDetails?.name}
                  </div>
                  <div className="payment-advice-screen-body-upi-details-content-bottom-left-id font-primary-regular">
                    {upiDetails?.id}
                  </div>
                </div>
                <img
                  src={
                    copiedLabel === 'upiId'
                      ? SVGS.CheckGreenIcon
                      : SVGS.CopyIconGray
                  }
                  alt=""
                  width={20}
                  onClick={() => {
                    onCopy(upiDetails?.id, 'upiId');
                  }}
                />
              </div>
            </div>
          </div>
        )}
        {bankAccountDetails.length > 0 && (
          <div className="payment-advice-screen-body-bank-details">
            <div className="payment-advice-screen-body-bank-details-title font-primary-semibold">
              <img src={SVGS.BankIcon} alt="" width={20} /> Bank Account
            </div>
            <div className="payment-advice-screen-body-bank-details-content">
              {bankAccountDetails.map((data, index) => {
                return (
                  <>
                    <div className="payment-advice-screen-body-bank-details-content-item border-bottom">
                      <div className="payment-advice-screen-body-bank-details-content-item-left font-primary-semibold">
                        {startCase(data.label)}
                      </div>
                      <div className="payment-advice-screen-body-bank-details-content-item-right font-primary-semibold">
                        {data.value}
                        <img
                          src={
                            copiedLabel === data.label
                              ? SVGS.CheckGreenIcon
                              : SVGS.CopyIconGray
                          }
                          alt=""
                          width={20}
                          onClick={() => {
                            onCopy(data.value, data.label);
                          }}
                        />
                      </div>
                    </div>
                    {index !== bankAccountDetails.length - 1 && (
                      <div className="horizontal-line"></div>
                    )}
                  </>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
