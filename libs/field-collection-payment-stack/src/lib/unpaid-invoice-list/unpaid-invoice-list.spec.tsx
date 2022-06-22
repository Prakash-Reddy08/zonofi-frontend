import React from 'react';
import { render } from '@testing-library/react-native';

import UnpaidInvoiceList from './unpaid-invoice-list';

describe('UnpaidInvoiceList', () => {
  it('should render successfully', () => {
    const { container } = render(<UnpaidInvoiceList />);
    expect(container).toBeTruthy();
  });
});
