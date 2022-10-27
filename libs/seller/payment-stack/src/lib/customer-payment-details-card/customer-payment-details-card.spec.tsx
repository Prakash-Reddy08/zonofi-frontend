import { render } from '@testing-library/react';

import CustomerPaymentDetailsCard from './customer-payment-details-card';

describe('CustomerPaymentDetailsCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerPaymentDetailsCard />);
    expect(baseElement).toBeTruthy();
  });
});
