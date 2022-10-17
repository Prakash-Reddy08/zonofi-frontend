import React from 'react';
import { render } from '@testing-library/react-native';

import SummaryCard from './summary-card';

describe('SummaryCard', () => {
  it('should render successfully', () => {
    const { container } = render(<SummaryCard />);
    expect(container).toBeTruthy();
  });
});
