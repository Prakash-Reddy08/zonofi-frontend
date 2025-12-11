import React from 'react';
import './invoice-status-chips.scss';
interface InvoiceStatusChipsProps {
  selectedStatus: string;
  statusChips: {
    label: string;
    value: string;
    onClick: () => void;
  }[];
}
export const InvoiceStatusChips: React.FC<InvoiceStatusChipsProps> = ({
  selectedStatus,
  statusChips,
}) => {
  return (
    <div className="invoice-status-chips">
      {statusChips.map((chip) => (
        <div
          key={chip.value}
          className={`invoice-status-chips-chip ${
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
