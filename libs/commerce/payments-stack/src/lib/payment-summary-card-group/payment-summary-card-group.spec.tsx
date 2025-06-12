import { render } from '@testing-library/react';

import { PaymentSummaryCardGroup } from './payment-summary-card-group';

describe('PaymentSummaryCardGroup', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentSummaryCardGroup />);
    expect(baseElement).toBeTruthy();
  });
});
