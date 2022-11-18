import { render } from '@testing-library/react';

import LedgerTabOptions from './ledger-tab-options';

describe('LedgerTabOptions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerTabOptions />);
    expect(baseElement).toBeTruthy();
  });
});
