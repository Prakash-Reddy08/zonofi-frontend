import { render } from '@testing-library/react';

import CombinedInvoiceList from './combined-invoice-list';

describe('CombinedInvoiceList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CombinedInvoiceList />);
    expect(baseElement).toBeTruthy();
  });
});
