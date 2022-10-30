import { render } from '@testing-library/react';

import LedgerListItem from './ledger-list-item';

describe('LedgerListItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerListItem />);
    expect(baseElement).toBeTruthy();
  });
});
