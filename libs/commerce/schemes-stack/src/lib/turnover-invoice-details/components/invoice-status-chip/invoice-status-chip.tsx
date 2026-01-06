import { InvoiceStatusEnum } from '@zonofi/seller-rtk-store';
import React, { useMemo } from 'react';
import './invoice-status-chip.scss';

interface InvoiceStatusChipProps {
  status: InvoiceStatusEnum;
}

export const InvoiceStatusChip: React.FC<InvoiceStatusChipProps> = ({
  status,
}) => {
  const chip = useMemo(() => {
    switch (status) {
      case InvoiceStatusEnum.PAYMENT_PENDING:
        return {
          text: 'Pending (Not Processing)',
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
