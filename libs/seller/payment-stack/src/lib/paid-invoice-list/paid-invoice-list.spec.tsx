import { render } from '@testing-library/react';

import PaidInvoiceList from './paid-invoice-list';

describe('PaidInvoiceList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaidInvoiceList />);
    expect(baseElement).toBeTruthy();
  });
});
