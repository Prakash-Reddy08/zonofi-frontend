import React, { useEffect } from 'react';
import { PartyAccountBook, Scheme } from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ActionCardWrapper } from './action-card-wrapper';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { color } from 'react-native-reanimated';
import moment from 'moment';

interface ChatActionLedgerCardProps {
  ledger: PartyAccountBook;
}

export const ChatActionLedgerCard: React.FC<ChatActionLedgerCardProps> = ({
  ledger,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 16,
  };

  const leftContentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  };

  const rightContentStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    height: '100%',
  };

  const leftTextStyle: React.CSSProperties = {
    marginLeft: 8,
    height: 48,
  };

  const rightTextStyle: React.CSSProperties = {
    display: 'flex',
    height: 48,
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  };

  const mainTextStyle: React.CSSProperties = {
    color: '#1D1D22',
    ...theme.fontConfig.semiBold,
    fontSize: 14,
  };
  const subTextStyle: React.CSSProperties = {
    color: '#808285',
    fontSize: 12,
    ...theme.fontConfig.regular,
  };

  const date = moment(ledger.transactionDate).format('Do MMM YYYY');
  const type =
    ledger.transactionType === 'INV'
      ? 'Purchase Invoice'
      : 'Payment Transaction';
  const code = ledger.docNumber;
  const isPositive = ledger.debitAmount > 0;
  const amount = isPositive
    ? getFormattedAmount(ledger?.debitAmount)
    : getFormattedAmount(ledger?.creditAmount);
  const balance = getFormattedAmount(ledger?.balance);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={containerStyle}>
        {' '}
        <div style={leftContentStyle}>
          {' '}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src={SHARED_SVGS.LedgerListIcon} />
          </div>
          <div style={leftTextStyle}>
            <div style={mainTextStyle}>
              {date} <br />
            </div>
            <div style={subTextStyle}>
              {type} <br /> {code}
            </div>
          </div>
        </div>
        <div style={rightContentStyle}>
          <div style={rightTextStyle}>
            <div
              style={{
                ...mainTextStyle,
                color: isPositive ? '#6BBE4E' : '#EA0500',
              }}
            >
              {amount}
            </div>
            <div style={subTextStyle}>Balance: {balance}</div>
          </div>
        </div>
      </div>
      <hr
        style={{
          height: 0,
          border: 0,
          borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
          width: '100%',
        }}
      />
    </div>
  );
};
