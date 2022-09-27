import React from 'react';
import { render } from '@testing-library/react-native';

import ItemSummaryCard from './item-summary-card';

describe('ItemSummaryCard', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemSummaryCard />);
    expect(container).toBeTruthy();
  });
});
