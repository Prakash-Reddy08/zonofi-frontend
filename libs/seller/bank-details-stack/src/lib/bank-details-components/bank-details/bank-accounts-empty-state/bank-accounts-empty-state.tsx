import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './bank-accounts-empty-state.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useLocation } from 'react-router-dom';

interface BankAccountsEmptyStateProps {
  onOpenDrawer: () => void;
}

export const BankAccountsEmptyState: React.FC<BankAccountsEmptyStateProps> = ({
  onOpenDrawer,
}) => {
  const location = useLocation();
  const isTargetPage = location.pathname.endsWith('/bankDetails');

  return (
    <div className="bank-accounts-empty-state">
      <img src={SHARED_PNGS.BankEmptyStateImage} alt="No Accounts found" />
      {isTargetPage ? (
        <span className="primary-font-semibold">
          No Bank Account Linked Yet
        </span>
      ) : (
        <div className="bank-accounts-empty-state-with-button">
          <span className="primary-font-semibold">
            No Bank Account or UPI added yet, would you like to add now?
          </span>
          <ZoButton
            label="Add"
            className="add-button-send-payment-request"
            startIcon={<SHARED_SVGS.AddIconComponent />}
            variant="primary"
            size="medium"
            onClick={onOpenDrawer}
          />
        </div>
      )}
    </div>
  );
};
