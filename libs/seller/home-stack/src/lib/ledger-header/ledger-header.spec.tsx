import { render } from '@testing-library/react';

import LedgerHeader from './ledger-header';

describe('LedgerHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerHeader />);
    expect(baseElement).toBeTruthy();
  });
});
