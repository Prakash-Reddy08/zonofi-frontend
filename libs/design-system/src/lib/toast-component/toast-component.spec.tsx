import React from 'react';
import { render } from '@testing-library/react-native';

import ToastComponent from './toast-component';

describe('ToastComponent', () => {
  it('should render successfully', () => {
    const { container } = render(<ToastComponent />);
    expect(container).toBeTruthy();
  });
});
