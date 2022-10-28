import React from 'react';
import { render } from '@testing-library/react-native';

import CustomerSideStackHeader from './customer-side-stack-header';

describe('CustomerSideStackHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<CustomerSideStackHeader />);
    expect(container).toBeTruthy();
  });
});
