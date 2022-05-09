import { render } from '@testing-library/react';

import InvoicePaymentHistoryItem from './invoice-payment-history-item';

describe('InvoicePaymentHistoryItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoicePaymentHistoryItem />);
    expect(baseElement).toBeTruthy();
  });
});
