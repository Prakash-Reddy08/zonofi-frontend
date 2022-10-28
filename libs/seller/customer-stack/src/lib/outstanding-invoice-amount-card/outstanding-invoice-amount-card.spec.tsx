import { render } from '@testing-library/react';

import OutstandingInvoiceAmountCard from './outstanding-invoice-amount-card';

describe('OutstandingInvoiceAmountCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OutstandingInvoiceAmountCard />);
    expect(baseElement).toBeTruthy();
  });
});
