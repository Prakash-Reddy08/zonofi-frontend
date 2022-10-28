import { render } from '@testing-library/react';

import PaymentStackPaymentsHeader from './payment-stack-payments-header';

describe('PaymentStackPaymentsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentStackPaymentsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
