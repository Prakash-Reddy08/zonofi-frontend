import React from 'react';
import { render } from '@testing-library/react-native';

import AppearAnimatedComponent from './appear-animated-component';

describe('AppearAnimatedComponent', () => {
  it('should render successfully', () => {
    const { container } = render(<AppearAnimatedComponent />);
    expect(container).toBeTruthy();
  });
});
