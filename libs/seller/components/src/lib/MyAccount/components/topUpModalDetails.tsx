import React, { useEffect, useState } from 'react';
import { TopUpModal } from './topUpModal';
import './topUpModalDetails.scss';
import {
  getWorkspace,
  useAppSelector,
  useTopUpMutation,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../Assets';
import { getFormattedAmount } from '@zonofi/common';
import { ZoInputText } from '@zonofi/zo-components';

interface TopUpModalDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: string) => void;
  amount: string;
  setAmount: (val: string) => void;
  selectedOrderAmount: string;
  setSelectedOrderAmount: (val: string) => void;
  totalAvaialbleCredits: number;
  perOrderPrice: string;
}

export const TopUpModalDetails: React.FC<TopUpModalDetailsProps> = ({
  isOpen,
  onClose,
  onConfirm,
  perOrderPrice,
  amount,
  setAmount,
  selectedOrderAmount,
  setSelectedOrderAmount,
  totalAvaialbleCredits,
}) => {
  const workspaceData = useAppSelector(getWorkspace);
  const [topUpReq, topUpRes] = useTopUpMutation();

  const incrementAmountOptions = [5000, 10000, 15000, 20000];

  const getTotalAmount = () => {
    const order = selectedOrderAmount ? parseInt(selectedOrderAmount, 10) : 0;
    return order;
  };

  const totalAmount = getTotalAmount();

  const errors = {
    minAmount: '',
  };

  const updateTotalAmount = (order: string | null, message: string | null) => {
    const total = (
      parseInt(order || '0', 10) + parseInt(message || '0', 10)
    ).toString();
    setAmount(total);
  };

  const topUpClick = ({ amount }: { amount: string }) => {
    topUpReq({
      body: {
        workspaceId: workspaceData.id,
        amount: Number(amount),
        platformCredit: Number(amount),
      },
      params: {
        sellerWorkspaceId: workspaceData.id,
      },
    });
  };

  const handleOrderAmountClick = (value: string) => {
    setSelectedOrderAmount(value);
    updateTotalAmount(value, selectedOrderAmount);
  };

  useEffect(() => {
    if (topUpRes.isSuccess && topUpRes.data) {
      if (topUpRes?.data?.redirectUrl) {
        window.location.href = topUpRes?.data?.redirectUrl;
      }
      onClose();
    } else if (topUpRes?.isError) {
      console.log('TopUp api failed');
    }
  }, [topUpRes]);

  return (
    <TopUpModal
      isOpen={isOpen}
      onClose={onClose}
      header=""
      // primaryBtnText="Pay"
      // secondaryBtnText="Cancel"
      // onPrimaryClick={() => onConfirm(amount)}
      primaryBtnText={totalAmount > 0 ? `Pay ₹${totalAmount}` : 'Pay'}
      onPrimaryClick={() => topUpClick({ amount })}
    >
      <div className="top-up-modal-content">
        <div className="head_sec">
          <span className="icon">
            <img src={SVGS.TopUpIcon} width={147} height={146} />
          </span>
          <h2 className="primary-font-bold">Top up account credits</h2>
        </div>
        <div className="topupordercredits">
          <div className="top_sec">
            <span className="left">
              <span className="title primary-font-semibold">
                Top up credits
              </span>
              <span className="desc primary-font-regular">
                Top up with the desired amount
              </span>
            </span>
            <span className="right">
              <span className="amount primary-font-bold">
                {getFormattedAmount(Number(totalAvaialbleCredits))}
              </span>
              <span className="desc primary-font-regular">
                Available Credits
              </span>
            </span>
          </div>
          <div className="amount_btn_sec order">
            <ZoInputText
              title=""
              required={true}
              placeholder="Enter Amount"
              onBlur={() => {}}
              error={!!errors.minAmount}
              helperText={errors.minAmount}
              startAdornment={<SVGS.RupeeComp width={20} height={20} />}
              showIcon
              inputFieldProps={{
                value: amount,
                onChange: (e: { target: { value: string } }) => {
                  Number(amount) <= 100
                    ? (errors.minAmount = 'Minimum amount is 100')
                    : (errors.minAmount = '');
                  setAmount(e.target.value);
                  handleOrderAmountClick(e.target.value);
                },
              }}
              name={''}
            />
            <div className="increment_amount-container">
              {incrementAmountOptions?.map((val) => (
                <span
                  className="increment_amount-container-options"
                  key={val}
                  onClick={() => {
                    setAmount(String(amount + val));
                    handleOrderAmountClick(String(amount + val));
                  }}
                >
                  + ₹{val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TopUpModal>
  );
};
