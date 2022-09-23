import React from 'react';
import { render } from '@testing-library/react-native';

import { VendorAnimatedHeader } from './vendor-animated-header';

describe('AnimatedHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<VendorAnimatedHeader />);
    expect(container).toBeTruthy();
  });
});
