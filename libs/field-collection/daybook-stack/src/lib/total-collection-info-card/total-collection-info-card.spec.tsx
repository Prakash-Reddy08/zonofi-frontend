import React from 'react';
import { render } from '@testing-library/react-native';

import TotalCollectionInfoCard from './total-collection-info-card';

describe('TotalCollectionInfoCard', () => {
  it('should render successfully', () => {
    const { container } = render(<TotalCollectionInfoCard />);
    expect(container).toBeTruthy();
  });
});
