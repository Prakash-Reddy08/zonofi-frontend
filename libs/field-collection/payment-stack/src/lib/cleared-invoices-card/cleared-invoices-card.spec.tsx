import { render } from '@testing-library/react';

import ClearedInvoicesCard from './cleared-invoices-card';

describe('ClearedInvoicesCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ClearedInvoicesCard />);
    expect(baseElement).toBeTruthy();
  });
});
