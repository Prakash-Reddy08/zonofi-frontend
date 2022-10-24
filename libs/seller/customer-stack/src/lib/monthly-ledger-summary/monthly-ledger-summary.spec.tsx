import { render } from '@testing-library/react';

import MonthlyLedgerSummary from './monthly-ledger-summary';

describe('MonthlyLedgerSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MonthlyLedgerSummary />);
    expect(baseElement).toBeTruthy();
  });
});
