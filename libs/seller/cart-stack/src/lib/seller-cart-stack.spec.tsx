import { render } from '@testing-library/react';

import SellerCartStack from './seller-cart-stack';

describe('SellerCartStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerCartStack />);
    expect(baseElement).toBeTruthy();
  });
});
