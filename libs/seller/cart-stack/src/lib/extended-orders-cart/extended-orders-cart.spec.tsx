import { render } from '@testing-library/react';

import OrdersCart from './extended-orders-cart';

describe('OrdersCart', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrdersCart />);
    expect(baseElement).toBeTruthy();
  });
});
