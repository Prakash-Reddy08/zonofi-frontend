import { render } from '@testing-library/react';

import LedgerList from './ledger-list';

describe('LedgerList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerList />);
    expect(baseElement).toBeTruthy();
  });
});
