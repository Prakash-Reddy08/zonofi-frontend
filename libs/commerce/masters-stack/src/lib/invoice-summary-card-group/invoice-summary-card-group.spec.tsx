import { render } from '@testing-library/react';

import InvoiceSummaryCardGroup from './invoice-summary-card-group';

describe('InvoiceSummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceSummaryCardGroup />);
    expect(baseElement).toBeTruthy();
  });
});
