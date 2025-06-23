import { render } from '@testing-library/react';

import { InvoicesList } from './invoices-list';

describe('InvoicesList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoicesList />);
    expect(baseElement).toBeTruthy();
  });
});
