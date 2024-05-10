import { render } from '@testing-library/react';

import InvoiceDetails from './invoice-details';

describe('InvoiceDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetails />);
    expect(baseElement).toBeTruthy();
  });
});
