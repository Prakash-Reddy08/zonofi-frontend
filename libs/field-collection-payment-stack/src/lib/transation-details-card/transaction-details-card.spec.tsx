import { render } from '@testing-library/react';

import PaymentSummary from './payment-summary';

describe('PaymentSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentSummary />);
    expect(baseElement).toBeTruthy();
  });
});
