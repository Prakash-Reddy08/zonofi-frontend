import { render } from '@testing-library/react';

import OrderSearchCard from './order-search-card';

describe('OrderSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
