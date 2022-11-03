import React from 'react';
import { render } from '@testing-library/react-native';

import AnimatedIcon from './animated-icon';

describe('AnimatedIcon', () => {
  it('should render successfully', () => {
    const { container } = render(<AnimatedIcon />);
    expect(container).toBeTruthy();
  });
});
