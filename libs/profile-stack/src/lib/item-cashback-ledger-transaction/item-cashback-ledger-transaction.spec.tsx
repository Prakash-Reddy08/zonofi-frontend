import React from 'react';
import { render } from '@testing-library/react-native';

import ItemCashbackLedgerTransaction from './item-cashback-ledger-transaction';

describe('ItemCashbackLedgerTransaction', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemCashbackLedgerTransaction />);
    expect(container).toBeTruthy();
  });
});
