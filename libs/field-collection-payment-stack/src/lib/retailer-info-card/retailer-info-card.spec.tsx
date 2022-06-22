import React from 'react';
import { render } from '@testing-library/react-native';

import RetailerInfoCard from './retailer-info-card';

describe('RetailerInfoCard', () => {
  it('should render successfully', () => {
    const { container } = render(<RetailerInfoCard />);
    expect(container).toBeTruthy();
  });
});
