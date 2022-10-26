import { render } from '@testing-library/react';

import LedgerPartyList from './ledger-party-list';

describe('LedgerPartyList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerPartyList />);
    expect(baseElement).toBeTruthy();
  });
});
