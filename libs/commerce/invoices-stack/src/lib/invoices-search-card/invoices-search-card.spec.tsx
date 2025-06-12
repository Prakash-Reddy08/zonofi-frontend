import { render } from '@testing-library/react';

import { InvoicesSearchCard } from './invoices-search-card';

describe('InvoicesSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoicesSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
