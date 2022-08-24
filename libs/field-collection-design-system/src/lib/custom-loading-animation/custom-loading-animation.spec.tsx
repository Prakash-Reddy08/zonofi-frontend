import React from 'react';
import { render } from '@testing-library/react-native';

import CustomLoadingAnimation from './custom-loading-animation';

describe('CustomLoadingAnimation', () => {
  it('should render successfully', () => {
    const { container } = render(<CustomLoadingAnimation />);
    expect(container).toBeTruthy();
  });
});
