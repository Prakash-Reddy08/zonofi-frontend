import { render } from '@testing-library/react';

import OrdersClaimsCard from './orders-claims-card';

describe('OrdersClaimsCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrdersClaimsCard />);
    expect(baseElement).toBeTruthy();
  });
});
