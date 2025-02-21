import { render } from '@testing-library/react';

import MiniCart from './mini-cart';

describe('MiniCart', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MiniCart />);
    expect(baseElement).toBeTruthy();
  });
});
