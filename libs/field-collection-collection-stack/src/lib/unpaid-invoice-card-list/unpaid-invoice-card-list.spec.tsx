import React from 'react';
import { render } from '@testing-library/react-native';

import UnpaidInvoiceCardList from './unpaid-invoice-card-list';

describe('UnpaidInvoiceCardList', () => {
  it('should render successfully', () => {
    const { container } = render(<UnpaidInvoiceCardList />);
    expect(container).toBeTruthy();
  });
});
