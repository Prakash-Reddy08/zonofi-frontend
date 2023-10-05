import { render } from '@testing-library/react';

import InvoiceDetailsSummary from './invoice-details-summary';

describe('InvoiceDetailsSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetailsSummary />);
    expect(baseElement).toBeTruthy();
  });
});
