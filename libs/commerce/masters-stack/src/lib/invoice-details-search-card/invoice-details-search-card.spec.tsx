import { render } from '@testing-library/react';

import { InvoiceDetailsSearchCard } from './invoice-details-search-card';

describe('{InvoiceDetailsSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetailsSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
