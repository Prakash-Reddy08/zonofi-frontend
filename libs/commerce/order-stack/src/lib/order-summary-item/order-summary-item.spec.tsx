import { render } from '@testing-library/react';

import OrderSummaryItem from './order-summary-item';

describe('OrderSummaryItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderSummaryItem />);
    expect(baseElement).toBeTruthy();
  });
});
