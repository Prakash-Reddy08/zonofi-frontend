import { render } from '@testing-library/react';

import OrdersDetailsSearchCard from './orders-details-search-card';

describe('OrdersDetailsSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrdersDetailsSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
