import React from 'react';
import { render } from '@testing-library/react-native';

import LoginCard from './login-card';

describe('LoginCard', () => {
  it('should render successfully', () => {
    const { container } = render(<LoginCard />);
    expect(container).toBeTruthy();
  });
});
