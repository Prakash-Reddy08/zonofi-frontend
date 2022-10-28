import React from 'react';
import { render } from '@testing-library/react-native';

import LatestSummaryClaimsCard from './latest-summary-claims-card';

describe('LatestSummaryClaimsCard', () => {
  it('should render successfully', () => {
    const { container } = render(<LatestSummaryClaimsCard />);
    expect(container).toBeTruthy();
  });
});
