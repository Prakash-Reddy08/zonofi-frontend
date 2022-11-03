import { render } from '@testing-library/react';

import LedgerViewTabs from './ledger-view-tabs';

describe('LedgerViewTabs', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerViewTabs />);
    expect(baseElement).toBeTruthy();
  });
});
