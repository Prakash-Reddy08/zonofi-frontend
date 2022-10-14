import { render } from '@testing-library/react';

import SellerCustomerStack from './seller-customer-stack';

describe('SellerCustomerStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerCustomerStack />);
    expect(baseElement).toBeTruthy();
  });
});
