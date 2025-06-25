import React, { useEffect, useState } from 'react';
import { TopUpModal } from './topUpModal';
import './topUpModalDetails.scss';
import {
  getWorkspace,
  TrackEventType,
  useAppSelector,
  useTopUpMutation,
  useTrackEventMutation,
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
}

type Error = {
  minAmount: string;
};

export const TopUpModalDetails: React.FC<TopUpModalDetailsProps> = ({
  isOpen,
  onClose,
  onConfirm,
  amount,
  setAmount,
  selectedOrderAmount,
  setSelectedOrderAmount,
  totalAvaialbleCredits,
}) => {
  const workspaceData = useAppSelector(getWorkspace);
  const [topUpReq, topUpRes] = useTopUpMutation();
  const [trackEventApi] = useTrackEventMutation();

  const [error, setError] = useState<Error>({ minAmount: '' });

  const incrementAmountOptions = [5000, 10000, 15000, 20000];

  const isValidDecimal = (value: string): boolean => {
    // This regex allows for:
    // - Optional digits before decimal point
    // - Optional decimal point followed by up to 2 digits
    // - Accounts for commas being removed before testing
    const cleanValue = value.replace(/,/g, '');
    return /^(\d*)?(\.\d{0,2})?$/.test(cleanValue);
  };

  const formatCurrency = (value: string | number): string => {
    if (!value) return '';
    const number = parseFloat(value.toString().replace(/,/g, ''));
    if (isNaN(number)) return '';
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
      .format(number)
      .replace(/,/g, '');
  };

  const updateTotalAmount = (order: string | null, message: string | null) => {
    const total = (
      parseInt(order || '0', 10) + parseInt(message || '0', 10)
    ).toString();
    setAmount(total);
  };

  const topUpClick = ({ amount }: { amount: string }) => {
    console.log('top up amount entered : ', amount);
    trackEventApi({ eventType: TrackEventType.TOPUP_INITIATED });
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

  // const handleOrderAmountClick = (value: string) => {
  //   setSelectedOrderAmount(value);
  //   updateTotalAmount(value, selectedOrderAmount);
  // };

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
      onClose={() => {
        onClose();
        setAmount('');
      }}
      header=""
      // primaryBtnText="Pay"
      // secondaryBtnText="Cancel"
      // onPrimaryClick={() => onConfirm(amount)}
      primaryBtnText={Number(amount) > 0 ? `Pay ₹${amount}` : 'Pay'}
      onPrimaryClick={() => topUpClick({ amount })}
      disabled={!!(Number(amount) < 5000)}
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
                Top up with the desired amount • min topUp amount ₹5000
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
              onBlur={(val) => {
                Number(val) < 5000
                  ? setError({ minAmount: 'Minimum amount is ₹5000' })
                  : setError({ minAmount: '' });
                const formatted = formatCurrency(val);
                setAmount(formatted);
              }}
              error={!!error.minAmount}
              helperText={error.minAmount}
              startAdornment={<SVGS.RupeeComp width={20} height={20} />}
              showIcon
              containerStyles={{
                background: 'white',
                borderRadius: '6px',
              }}
              inputFieldProps={{
                value: amount,
                onChange: (e: { target: { value: string } }) => {
                  const raw = e.target.value;
                  if (
                    isValidDecimal(raw) &&
                    ((raw?.split('.') && raw?.split('.')[0]?.length <= 6) ||
                      (raw?.split('.')?.length > 1 &&
                        raw?.split('.')[1].length <= 2))
                  ) {
                    setAmount(e.target.value); // do not format if valid decimal
                    setSelectedOrderAmount(e.target.value);
                  }
                },
              }}
              name={''}
            />
            <div className="increment_amount-container">
              {incrementAmountOptions?.map((val) => (
                <span
                  className="increment_amount-container-options primary-font-regular"
                  key={val}
                  onClick={() => {
                    setAmount(String(Number(amount) + Number(val)));
                    setSelectedOrderAmount(
                      String(Number(amount) + Number(val))
                    );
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
