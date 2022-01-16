import React from 'react';
import { render } from '@testing-library/react-native';

import RewardLinearGradientCard from './reward-linear-gradient-card';

describe('RewardLinearGradientCard', () => {
  it('should render successfully', () => {
    const { container } = render(<RewardLinearGradientCard />);
    expect(container).toBeTruthy();
  });
});
