import { render } from '@testing-library/react';

import LedgerSummaryCard from './ledger-summary-card';

describe('LedgerSummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerSummaryCard />);
    expect(baseElement).toBeTruthy();
  });
});
