import { render } from '@testing-library/react';

import PaidInvoiceItem from './paid-invoice-item';

describe('PaidInvoiceItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaidInvoiceItem />);
    expect(baseElement).toBeTruthy();
  });
});
