import React from 'react';
import { render } from '@testing-library/react-native';

import CustomerStackHeader from './customer-stack-header';

describe('CustomerStackHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<CustomerStackHeader />);
    expect(container).toBeTruthy();
  });
});
