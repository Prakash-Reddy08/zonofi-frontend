import React from 'react';
import { render } from '@testing-library/react-native';

import UnpaidInvoiceItem from './unpaid-invoice-item';

describe('UnpaidInvoiceItem', () => {
  it('should render successfully', () => {
    const { container } = render(<UnpaidInvoiceItem />);
    expect(container).toBeTruthy();
  });
});
