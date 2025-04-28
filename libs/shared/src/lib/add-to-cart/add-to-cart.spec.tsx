import { render } from '@testing-library/react';

import AddToCart from './add-to-cart';

describe('AddToCart', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddToCart />);
    expect(baseElement).toBeTruthy();
  });
});
