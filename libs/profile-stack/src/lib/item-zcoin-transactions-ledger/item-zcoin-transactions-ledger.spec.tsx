import React from 'react';
import { render } from '@testing-library/react-native';

import ItemZcoinTransactionsLedger from './item-zcoin-transactions-ledger';

describe('ItemZcoinTransactionsLedger', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemZcoinTransactionsLedger />);
    expect(container).toBeTruthy();
  });
});
