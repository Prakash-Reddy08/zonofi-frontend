import { render } from '@testing-library/react';

import CartCfaHeader from './cart-group-header';

describe('CartCfaHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CartCfaHeader />);
    expect(baseElement).toBeTruthy();
  });
});
