import { SHARED_PNGS } from '@zonofi/shared';
import React from 'react';
import './bank-accounts-empty-state.scss';

export const BankAccountsEmptyState: React.FC = () => {
  return (
    <div className="bank-accounts-empty-state">
      <img src={SHARED_PNGS.BankEmptyStateImage} alt="No Accounts found" />
      <span className="primary-font-semibold">No Bank Account Linked Yet</span>
    </div>
  );
};
