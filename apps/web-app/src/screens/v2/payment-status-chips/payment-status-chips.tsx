import React from 'react';
import './payment-status-chips.scss';
interface PaymentStatusChipsProps {
  selectedStatus: string;
  statusChips: {
    label: string;
    value: string;
    onClick: () => void;
  }[];
}
export const PaymentStatusChips: React.FC<PaymentStatusChipsProps> = ({
  selectedStatus,
  statusChips,
}) => {
  return (
    <div className="payment-status-chips">
      {statusChips.map((chip) => (
        <div
          key={chip.value}
          className={`payment-status-chips-chip ${
            selectedStatus === chip.value ? 'active' : ''
          }`}
          onClick={chip.onClick}
        >
          {chip.label}
        </div>
      ))}
    </div>
  );
};
