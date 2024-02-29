import { render } from '@testing-library/react';

import OrderProductsList from './order-products-list';

describe('OrderProductsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderProductsList />);
    expect(baseElement).toBeTruthy();
  });
});
