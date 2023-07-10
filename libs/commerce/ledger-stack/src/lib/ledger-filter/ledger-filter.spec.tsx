import { render } from '@testing-library/react';

import LedgerFilter from './ledger-filter';

describe('LedgerFilter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerFilter />);
    expect(baseElement).toBeTruthy();
  });
});
