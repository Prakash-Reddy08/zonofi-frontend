import { render } from '@testing-library/react';

import OrderCartTable from './order-cart-table';

describe('OrderCartTable', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderCartTable />);
    expect(baseElement).toBeTruthy();
  });
});
