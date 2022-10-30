import { render } from '@testing-library/react';

import LedgerBalanceCard from './ledger-balance-card';

describe('LedgerBalanceCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerBalanceCard />);
    expect(baseElement).toBeTruthy();
  });
});
