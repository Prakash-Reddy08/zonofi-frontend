import { render } from '@testing-library/react';

import CommerceLedgerStack from './commerce-ledger-stack';

describe('CommerceLedgerStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceLedgerStack />);
    expect(baseElement).toBeTruthy();
  });
});
