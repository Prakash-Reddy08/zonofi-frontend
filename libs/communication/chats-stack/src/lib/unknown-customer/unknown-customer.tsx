import React, { useContext, useMemo } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import './unknown-customer.scss';

interface UnknownCustomer {}

export const UnknownCustomer: React.FC<UnknownCustomer> = () => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="unknown-msg-root" style={{ borderColor: '#BAA0FF' }}>
      <span
        className="unknown-msg comms-font-size-regular"
        style={{ ...theme.fontConfig.regular }}
      >
        Looks like a new customer is trying to place an order. Please create a
        customer to start accepting the orders.
      </span>
      <div className="button-container">
        <COMMS_SVGS.AddCustomer />
        <button
          key={'accept'}
          style={{
            ...theme.fontConfig.semiBold,
          }}
          onClick={() => {}}
          className="comms-font-size-regular"
          disabled={false}
        >
          Accept and Create Customer
        </button>
        <div className="reject-button-container">
          <COMMS_SVGS.AddCustomer />
          <button
            key={'reject'}
            style={{
              ...theme.fontConfig.semiBold,
            }}
            onClick={() => {}}
            className="comms-font-size-regular"
            disabled={false}
          >
            Reject Invite
          </button>
        </div>
      </div>
    </div>
  );
};
