import { render } from '@testing-library/react';

import CustomerPaymentList from './customer-payment-list';

describe('CustomerPaymentList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerPaymentList />);
    expect(baseElement).toBeTruthy();
  });
});
