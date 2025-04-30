import React, { useEffect, useState } from 'react';
import { TopUpModal } from './topUpModal';
import { SVGS } from '@zonofi/seller-components';
import './topUpModalDetails.scss';
import {
  getWorkspace,
  useAppSelector,
  useTopUpMutation,
} from '@zonofi/seller-rtk-store';

interface TopUpModalDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: string) => void;
  amount: string;
  setAmount: (val: string) => void;
  availableOrderCredits: string;
  availableMessageCredits: string;
  selectedOrderAmount: string;
  setSelectedOrderAmount: (val: string) => void;
  selectedMessageAmount: string;
  setSelectedMessageAmount: (val: string) => void;
}

const orderamountOptions = ['2000', '4000', '6000', '8000', '10000', '15000'];
const messageamountOptions = ['500', '1000', '1500', '2000', '2500', '3000'];

export const TopUpModalDetails: React.FC<TopUpModalDetailsProps> = ({
  isOpen,
  onClose,
  onConfirm,
  amount,
  setAmount,
  availableMessageCredits,
  availableOrderCredits,
  selectedMessageAmount,
  selectedOrderAmount,
  setSelectedMessageAmount,
  setSelectedOrderAmount,
}) => {
  const workspaceData = useAppSelector(getWorkspace);
  const [topUpReq, topUpRes] = useTopUpMutation();

  const getTotalAmount = () => {
    const order = selectedOrderAmount ? parseInt(selectedOrderAmount, 10) : 0;
    const message = selectedMessageAmount
      ? parseInt(selectedMessageAmount, 10)
      : 0;
    return order + message;
  };

  const totalAmount = getTotalAmount();

  const updateTotalAmount = (order: string | null, message: string | null) => {
    const total = (
      parseInt(order || '0', 10) + parseInt(message || '0', 10)
    ).toString();
    setAmount(total);
  };

  const topUpClick = ({
    amount,
    transactionCredit,
    consumptionCredit,
  }: {
    amount: string;
    transactionCredit: string;
    consumptionCredit: string;
  }) => {
    topUpReq({
      body: {
        workspaceId: workspaceData.id,
        amount: Number(amount),
        transactionCredit: Number(transactionCredit),
        consumptionCredit: Number(consumptionCredit),
      },
      params: {
        sellerWorkspaceId: workspaceData.id,
      },
    });
  };

  const handleOrderAmountClick = (value: string) => {
    setSelectedOrderAmount(value);
    updateTotalAmount(value, selectedMessageAmount);
  };

  const handleMessageAmountClick = (value: string) => {
    setSelectedMessageAmount(value);
    updateTotalAmount(selectedOrderAmount, value);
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
      onPrimaryClick={() =>
        topUpClick({
          amount,
          transactionCredit: selectedOrderAmount,
          consumptionCredit: selectedMessageAmount,
        })
      }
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
              <span className="desc">
                As per your plan ₹20/order is the rate
              </span>
            </span>
            <span className="right">
              <span className="amount primary-font-bold">
                {availableOrderCredits}
              </span>
              <span className="desc">Available Order Credits</span>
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
                  <span className="price">₹{val}</span>
                  <span className="icon">
                    <img
                      src={
                        isActive
                          ? SVGS.RadioCheckedIcon
                          : SVGS.RadioCheckBoxIcon
                      }
                    />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="topupordercredits message">
          <div className="top_sec">
            <span className="left">
              <span className="title primary-font-semibold">
                Top up message credits
              </span>
              <span className="desc">
                Whatsapp message rate ₹0.12/utility message, ₹0.88/marketing
                message
              </span>
            </span>
            <span className="right">
              <span className="amount primary-font-bold">
                {availableMessageCredits}
              </span>
              <span className="desc">Available Message Credits</span>
            </span>
          </div>
          <div className="amount_btn_sec message">
            {messageamountOptions.map((val) => {
              const isActive = selectedMessageAmount === val;
              return (
                <div
                  key={`message-${val}`}
                  className={`btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleMessageAmountClick(val)}
                >
                  <span className="price">₹{val}</span>
                  <span className="icon">
                    <img
                      src={
                        isActive
                          ? SVGS.RadioCheckedIcon
                          : SVGS.RadioCheckBoxIcon
                      }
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
