import { render } from '@testing-library/react';

import InvoiceDetailsHeader from './invoice-details-header';

describe('InvoiceDetailsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetailsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
