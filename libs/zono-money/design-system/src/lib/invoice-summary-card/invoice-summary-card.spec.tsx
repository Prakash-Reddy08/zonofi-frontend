import { render } from '@testing-library/react';

import InvoiceSummaryCard from './invoice-summary-card';

describe('InvoiceSummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceSummaryCard />);
    expect(baseElement).toBeTruthy();
  });
});
