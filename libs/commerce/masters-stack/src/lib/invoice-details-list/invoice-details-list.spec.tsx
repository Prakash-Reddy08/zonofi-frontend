import { render } from '@testing-library/react';

import InvoiceDetailsList from './invoice-details-list';

describe('InvoiceDetailsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetailsList />);
    expect(baseElement).toBeTruthy();
  });
});
