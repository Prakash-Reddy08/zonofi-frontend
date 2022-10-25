import React from 'react';
import { render } from '@testing-library/react-native';

import LedgerSummaryCard from './ledger-summary-card';

describe('TransactionSummaryCard', () => {
  it('should render successfully', () => {
    const { container } = render(<LedgerSummaryCard />);
    expect(container).toBeTruthy();
  });
});
