import { render } from '@testing-library/react';

import LedgerItem from './ledger-item';

describe('LedgerItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerItem />);
    expect(baseElement).toBeTruthy();
  });
});
