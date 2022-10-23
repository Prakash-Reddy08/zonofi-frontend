import { render } from '@testing-library/react';

import CustomerPaymentItemData from './customer-payment-item-data';

describe('CustomerPaymentItemData', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerPaymentItemData />);
    expect(baseElement).toBeTruthy();
  });
});
