import { render } from '@testing-library/react';

import PaymentDetailsSummary from './payment-details-summary';

describe('PaymentDetailsSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentDetailsSummary />);
    expect(baseElement).toBeTruthy();
  });
});
