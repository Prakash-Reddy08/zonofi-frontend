import React from 'react';
import { render } from '@testing-library/react-native';

import TransactionSummaryCard from './transaction-summary-card';

describe('TransactionSummaryCard', () => {
  it('should render successfully', () => {
    const { container } = render(<TransactionSummaryCard />);
    expect(container).toBeTruthy();
  });
});
