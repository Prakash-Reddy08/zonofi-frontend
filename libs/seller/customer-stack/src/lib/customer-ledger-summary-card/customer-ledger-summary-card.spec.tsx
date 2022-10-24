import { render } from '@testing-library/react';

import CustomerLedgerSummaryCard from './customer-ledger-summary-card';

describe('CustomerLedgerSummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerLedgerSummaryCard />);
    expect(baseElement).toBeTruthy();
  });
});
