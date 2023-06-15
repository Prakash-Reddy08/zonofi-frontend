import { render } from '@testing-library/react';

import CartCard from './cart-card';

describe('CartCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CartCard />);
    expect(baseElement).toBeTruthy();
  });
});
