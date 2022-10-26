import { render } from '@testing-library/react';

import LedgerListView from './ledger-list-view';

describe('LedgerListView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerListView />);
    expect(baseElement).toBeTruthy();
  });
});
