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

const orderamountOptions = ['2000', '4000', '6000', '8000', '10000', '15000'];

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

  const getTotalAmount = () => {
    const order = selectedOrderAmount ? parseInt(selectedOrderAmount, 10) : 0;
    return order;
  };

  const totalAmount = getTotalAmount();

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
                Top up order credits
              </span>
              <span className="desc primary-font-regular">
                As per your plan ₹{perOrderPrice || 20}/order is the rate
              </span>
            </span>
            <span className="right">
              <span className="amount primary-font-bold">
                {getFormattedAmount(Number(totalAvaialbleCredits))}
              </span>
              <span className="desc primary-font-regular">
                Available Order Credits
              </span>
            </span>
          </div>
          <div className="amount_btn_sec order">
            {orderamountOptions.map((val) => {
              const isActive = selectedOrderAmount === val;
              return (
                <div
                  key={`order-${val}`}
                  className={`btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleOrderAmountClick(val)}
                >
                  <span
                    className={`price ${
                      isActive
                        ? 'active primary-font-semibold'
                        : 'primary-font-regular'
                    }`}
                  >
                    ₹{val}
                  </span>
                  <span className="icon">
                    <img
                      src={
                        isActive
                          ? SVGS.RadioCheckedIcon
                          : SVGS.RadioCheckBoxIcon
                      }
                      alt="radio"
                    />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </TopUpModal>
  );
};
