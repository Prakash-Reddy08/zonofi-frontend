import React from 'react';
import { EngagedStatus } from './interface';
import { SHARED_SVGS } from '@zonofi/shared';
import './invoice-engaged-status.scss';

interface InvoiceEngagedStatusProps {
  engagedStatus: EngagedStatus | null;
}
export const InvoiceEngagedStatus: React.FC<InvoiceEngagedStatusProps> = ({
  engagedStatus,
}) => {
  const text =
    engagedStatus === EngagedStatus.generate_payment_advice
      ? 'Generate payment advice'
      : engagedStatus === EngagedStatus.raise_an_issue
        ? 'Raised an issue'
        : '-';
  return (
    <div className="invoice-engaged-status">
      {text !== '-' && <img src={SHARED_SVGS.Click} alt="" />}
      <span className="invoice-engaged-status-text">{text}</span>
    </div>
  );
};
