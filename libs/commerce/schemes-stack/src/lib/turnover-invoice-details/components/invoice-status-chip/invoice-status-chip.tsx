import React, { useMemo } from 'react';
import './invoice-status-chip.scss';

interface InvoiceStatusChipProps {
  status: 'APPROVED' | 'REJECTED' | 'PENDING';
}

export const InvoiceStatusChip: React.FC<InvoiceStatusChipProps> = ({
  status,
}) => {
  const chip = useMemo(() => {
    switch (status) {
      case 'PENDING':
        return {
          text: 'Pending',
          class: 'pending-chip',
        };
      default:
        return {
          text: '',
          class: '',
        };
    }
  }, [status]);

  return (
    <div className={`invoice-status-chip primary-font-regular ${chip?.class}`}>
      {chip?.text}
    </div>
  );
};
