import { render } from '@testing-library/react';

import CartOrderTitle from './cart-order-title';

describe('CartOrderTitle', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CartOrderTitle />);
    expect(baseElement).toBeTruthy();
  });
});
