import React from 'react';
import { render } from '@testing-library/react-native';

import OneTimePasswordToast from './one-time-password-toast';

describe('OneTimePasswordToast', () => {
  it('should render successfully', () => {
    const { container } = render(<OneTimePasswordToast />);
    expect(container).toBeTruthy();
  });
});
