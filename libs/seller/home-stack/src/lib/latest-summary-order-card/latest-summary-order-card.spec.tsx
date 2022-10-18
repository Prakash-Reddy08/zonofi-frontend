import React from 'react';
import { render } from '@testing-library/react-native';

import LatestSummaryOrderCard from './latest-summary-order-card';

describe('LatestSummaryOrderCard', () => {
  it('should render successfully', () => {
    const { container } = render(<LatestSummaryOrderCard />);
    expect(container).toBeTruthy();
  });
});
