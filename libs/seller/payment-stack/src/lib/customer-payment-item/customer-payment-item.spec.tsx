import { render } from '@testing-library/react';

import CustomerPaymentItem from './customer-payment-item';

describe('CustomerPaymentItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerPaymentItem />);
    expect(baseElement).toBeTruthy();
  });
});
