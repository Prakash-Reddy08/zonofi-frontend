import { render } from '@testing-library/react';

import OrderStatusHistory from './order-status-history';

describe('OrderStatusHistory', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderStatusHistory />);
    expect(baseElement).toBeTruthy();
  });
});
