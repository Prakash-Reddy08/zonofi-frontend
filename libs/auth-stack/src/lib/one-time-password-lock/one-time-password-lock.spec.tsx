import React from 'react';
import { render } from '@testing-library/react-native';

import OneTimePasswordLock from './one-time-password-lock';

describe('OneTimePasswordLock', () => {
  it('should render successfully', () => {
    const { container } = render(<OneTimePasswordLock />);
    expect(container).toBeTruthy();
  });
});
