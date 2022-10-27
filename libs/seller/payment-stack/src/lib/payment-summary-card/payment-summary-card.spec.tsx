import { render } from '@testing-library/react';

import PaymentSummaryCard from './payment-summary-card';

describe('PaymentSummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentSummaryCard />);
    expect(baseElement).toBeTruthy();
  });
});
