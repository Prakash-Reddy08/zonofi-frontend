import React from 'react';
import { render } from '@testing-library/react-native';

import GeneralInfoGradientCard from './general-info-gradient-card';

describe('GeneralInfoGradientCard', () => {
  it('should render successfully', () => {
    const { container } = render(<GeneralInfoGradientCard />);
    expect(container).toBeTruthy();
  });
});
