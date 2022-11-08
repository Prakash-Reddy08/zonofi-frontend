import { render } from '@testing-library/react';

import PaymentSummaryCardDetails from './payment-summary-card-details';

describe('PaymentSummaryCardDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentSummaryCardDetails />);
    expect(baseElement).toBeTruthy();
  });
});
