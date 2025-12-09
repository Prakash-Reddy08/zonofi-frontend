import { getFormattedAmount } from '@zonofi/common';

export const LedgerRowClosing = ({
  closingBalance,
  isTrialBalanceLoading = false,
}: {
  closingBalance: number | string;
  isTrialBalanceLoading?: boolean;
}) => (
  <div className="ledger-grid-closing ledger-view-closing font-regular">
    <span className="ledger-view-closing-text font-semibold">
      Closing Balance (To Pay)
    </span>
    <span className="ledger-view-closing-amount font-semibold">
      {closingBalance ? getFormattedAmount(Number(closingBalance), true) : '-'}
    </span>
  </div>
);
