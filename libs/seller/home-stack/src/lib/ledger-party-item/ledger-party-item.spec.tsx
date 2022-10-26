import { render } from '@testing-library/react';

import LedgerPartyItem from './ledger-party-item';

describe('LedgerPartyItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerPartyItem />);
    expect(baseElement).toBeTruthy();
  });
});
