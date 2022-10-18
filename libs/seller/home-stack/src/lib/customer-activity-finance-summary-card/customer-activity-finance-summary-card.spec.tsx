import React from 'react';
import { render } from '@testing-library/react-native';

import CustomerActivityFinanceSummaryCard from './customer-activity-finance-summary-card';

describe('CustomerActivityFinanceSummaryCard', () => {
  it('should render successfully', () => {
    const { container } = render(<CustomerActivityFinanceSummaryCard />);
    expect(container).toBeTruthy();
  });
});
