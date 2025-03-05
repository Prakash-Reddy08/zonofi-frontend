import { render } from '@testing-library/react';

import CartTabs from './cart-tabs';

describe('CartTabs', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CartTabs />);
    expect(baseElement).toBeTruthy();
  });
});
