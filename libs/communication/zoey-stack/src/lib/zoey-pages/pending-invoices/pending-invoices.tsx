import React, { useContext } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { dispatch, updateZoeyScreen } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import './pending-invoices.scss';

export const PendingInvoices: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="zoey-pending-invoices">
      <div className="zoey-pending-invoices-header">
        <COMMS_SVGS.RightArrow className="arrow" onClick={() => {}} />
        <span
          style={theme.fontConfig.semiBold}
          className="comms-font-size-medium"
          onClick={() => dispatch(updateZoeyScreen('chat'))}
        >
          Back
        </span>
      </div>
    </div>
  );
};
