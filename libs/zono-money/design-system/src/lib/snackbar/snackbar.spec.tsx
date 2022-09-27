import React from 'react';
import { render } from '@testing-library/react-native';

import { Snackbar } from './snackbar';

describe('Snackbar', () => {
  it('should render successfully', () => {
    const { container } = render(<Snackbar />);
    expect(container).toBeTruthy();
  });
});
