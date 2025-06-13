import { render } from '@testing-library/react';

import LedgerFilterOptions from './ledger-filter-options';

describe('LedgerFilterOptions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerFilterOptions />);
    expect(baseElement).toBeTruthy();
  });
});
