import { render } from '@testing-library/react';

import OrdersCard from './orders-card';

describe('OrdersCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrdersCard />);
    expect(baseElement).toBeTruthy();
  });
});
