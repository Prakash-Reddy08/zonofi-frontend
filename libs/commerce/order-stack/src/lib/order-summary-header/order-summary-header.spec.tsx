import { render } from '@testing-library/react';

import OrderSummaryHeader from './order-summary-header';

describe('OrderSummaryHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderSummaryHeader />);
    expect(baseElement).toBeTruthy();
  });
});
