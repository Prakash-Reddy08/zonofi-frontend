import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { ZoButton } from '@zonofi/zo-components';
import './bank-details-screen-header.scss';

interface BankDetailsHeaderProps {
  onButtonClick: () => void;
}

export const BankDetailsScreenHeader: React.FC<BankDetailsHeaderProps> = ({
  onButtonClick,
}) => {
  return (
    <div className="bank-details-screen-header">
      <div className="bank-details-screen-header-components">
        <div className="bank-details-screen-header-components-left">
          <div className="bank-details-screen-header-components-left-heading primary-font-semibold">
            Manage My Account
          </div>
          <div className="bank-details-screen-header-components-left-subheading primary-font-regular">
            All payments received through payment collection infra will be
            settled to your default bank account
          </div>
        </div>
        <div className="bank-details-screen-header-components-right">
          <ZoButton
            startIcon={<SHARED_SVGS.AddIconComponent />}
            label="Add Account"
            onClick={onButtonClick}
            size="medium"
            style={{
              width: '143px',
              height: '44px',
            }}
          />
        </div>
      </div>
    </div>
  );
};
