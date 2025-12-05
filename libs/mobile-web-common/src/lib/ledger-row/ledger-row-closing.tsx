import { getFormattedAmount } from '@zonofi/common';

export const LedgerRowClosing = ({
  closingBalance,
}: {
  closingBalance: number;
}) => (
  <div className="ledger-grid-closing ledger-view-closing font-regular">
    <span className="ledger-view-closing-text font-semibold">
      Closing balance to pay
    </span>
    <span className="ledger-view-closing-amount font-semibold">
      {closingBalance ? getFormattedAmount(closingBalance) : '-'}
    </span>
  </div>
);
