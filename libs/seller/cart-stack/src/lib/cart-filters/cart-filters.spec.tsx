import { render } from '@testing-library/react';

import CartFilters from './cart-filters';

describe('CartFilters', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CartFilters />);
    expect(baseElement).toBeTruthy();
  });
});
