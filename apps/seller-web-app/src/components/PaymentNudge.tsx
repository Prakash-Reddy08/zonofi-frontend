import { Button } from '@mui/material';
import './payment-nudge.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { TopUpModalDetails } from 'libs/seller/components/src/lib/MyAccount/components/topUpModalDetails';
import React, { useState } from 'react';

export const PaymentNudge: React.FC = () => {
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState<boolean>(false);
  const [topUpAmount, setTopUpAmount] = useState<string>('0');
  const [selectedOrderAmount, setSelectedOrderAmount] = useState<string | null>(
    null
  );
  return (
    <>
      <div className="payment-nudge">
        <div className="payment-nudge-container">
          <Z_SVGS.WarningBlack width={20} height={20} />
          <span className="payment-nudge-container-text primary-font-semibold">
            You’re low on credits. You won’t be able to place orders or send
            messages soon. Top up now to keep things running smoothly.
          </span>
          <Button
            className="payment-nudge-container-topup-btn primary-font-regular"
            variant="contained"
            onClick={() => setIsTopUpModalOpen(true)}
          >
            Top Up
          </Button>{' '}
        </div>
      </div>
      <TopUpModalDetails
        isOpen={isTopUpModalOpen}
        onClose={() => setIsTopUpModalOpen(false)}
        onConfirm={(amount) => {
          console.log('Top up with:', amount);
          setIsTopUpModalOpen(false);
          // handle actual top-up logic
        }}
        amount={topUpAmount}
        setAmount={setTopUpAmount}
        totalAvaialbleCredits={0}
        selectedOrderAmount={selectedOrderAmount}
        setSelectedOrderAmount={setSelectedOrderAmount}
      />
    </>
  );
};
