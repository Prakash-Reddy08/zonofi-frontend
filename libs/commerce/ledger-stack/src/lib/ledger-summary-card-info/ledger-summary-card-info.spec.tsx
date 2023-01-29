import { render } from '@testing-library/react';

import LedgerSummaryCardInfo from './ledger-summary-card-info';

describe('LedgerSummaryCardInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerSummaryCardInfo />);
    expect(baseElement).toBeTruthy();
  });
});
