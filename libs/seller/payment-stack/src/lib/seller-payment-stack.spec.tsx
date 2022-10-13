import { render } from '@testing-library/react';

import SellerPaymentStack from './seller-payment-stack';

describe('SellerPaymentStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerPaymentStack />);
    expect(baseElement).toBeTruthy();
  });
});
